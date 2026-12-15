import { NextRequest, NextResponse } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, appendFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  ALLOWED_SCREENSHOT_MIMES,
  CONTACT_CATEGORY_MAP,
  MAX_SCREENSHOT_BYTES,
  validateContactPayload,
  type RawContactPayload,
} from "@/lib/contact/schema";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 4 * 1024 * 1024; // 4 MB including multipart overhead
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 6;
const DEDUPE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes

// Process-scoped rate limit and idempotency stores
const ipWindowMap = new Map<string, number[]>();
const submissionCache = new Map<
  string,
  { referenceId: string; receivedAt: string; expiresAt: number }
>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const timestamps = (ipWindowMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    ipWindowMap.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }
  timestamps.push(now);
  ipWindowMap.set(ip, timestamps);
  return { allowed: true };
}

function detectImageExtensionFromMagic(bytes: Uint8Array): ".png" | ".jpg" | ".webp" | null {
  if (bytes.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return ".png";
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return ".jpg";
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return ".webp";
  }

  return null;
}

function pruneSubmissionCache() {
  const now = Date.now();
  for (const [key, entry] of submissionCache.entries()) {
    if (entry.expiresAt <= now) {
      submissionCache.delete(key);
    }
  }
}

async function dispatchOptionalNotifications(
  referenceId: string,
  data: RawContactPayload,
  attachmentName?: string
) {
  const categoryLabel = CONTACT_CATEGORY_MAP[data.category]?.label ?? data.category;
  const resendKey = process.env.RESEND_API_KEY;
  const contactTo = process.env.CONTACT_TO_EMAIL;
  const contactFrom = process.env.CONTACT_FROM_EMAIL || "ReviewCraft <onboarding@resend.dev>";

  if (resendKey && contactTo) {
    const lines = [
      `Reference: ${referenceId}`,
      `Topic: ${categoryLabel}`,
      `From: ${data.name} <${data.email}>`,
      data.platformName ? `Platform: ${data.platformName} (${data.platformId || ""})` : "",
      data.pageUrl ? `Page URL: ${data.pageUrl}` : "",
      data.deviceType ? `Device: ${data.deviceType}` : "",
      data.browser ? `Browser: ${data.browser}` : "",
      data.stepsToReproduce ? `\nSteps to Reproduce:\n${data.stepsToReproduce}` : "",
      data.expectedBehavior ? `\nExpected Behavior:\n${data.expectedBehavior}` : "",
      data.actualBehavior ? `\nActual Behavior:\n${data.actualBehavior}` : "",
      data.requestedFeature ? `Requested Feature: ${data.requestedFeature}` : "",
      data.featureBenefit ? `\nFeature Benefit:\n${data.featureBenefit}` : "",
      data.requestedPlatformName
        ? `Requested Platform: ${data.requestedPlatformName} (${data.requestedPlatformCategory || "Unspecified"})`
        : "",
      data.officialPlatformUrl ? `Official URL: ${data.officialPlatformUrl}` : "",
      data.requestedInterfaceType ? `Interface Type: ${data.requestedInterfaceType}` : "",
      data.intendedUse ? `\nIntended Use:\n${data.intendedUse}` : "",
      data.interfaceElement ? `Interface Element: ${data.interfaceElement}` : "",
      data.organizationName ? `Organization: ${data.organizationName}` : "",
      data.website ? `Website: ${data.website}` : "",
      data.collaborationType ? `Collaboration Type: ${data.collaborationType}` : "",
      data.legalInquiryType ? `Legal Inquiry Type: ${data.legalInquiryType}` : "",
      `\nMessage:\n${data.message}`,
      attachmentName ? `\nAttachment stored: ${attachmentName}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFrom,
        to: [contactTo],
        reply_to: data.email,
        subject: `[${referenceId}] [${categoryLabel}] ${data.subject}`,
        text: lines,
      }),
    });

    if (!res.ok) {
      console.error("[/api/contact] Resend delivery failed with status:", res.status);
    }
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          category: categoryLabel,
          subject: data.subject,
          fromName: data.name,
          fromEmail: data.email,
          platform: data.platformName || data.requestedPlatformName || null,
          hasAttachment: Boolean(attachmentName),
        }),
      });
    } catch {
      console.error("[/api/contact] Webhook delivery failed.");
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const len = Number.parseInt(contentLengthHeader, 10);
      if (!Number.isNaN(len) && len > MAX_REQUEST_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            error: "Request size exceeds the 4 MB limit. Please use a smaller screenshot.",
          },
          { status: 413 }
        );
      }
    }

    const ip = getClientIp(req);
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions from your connection. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec ?? 60) },
        }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    const rawPayload: Record<string, unknown> = {};
    let attachmentFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      for (const [key, value] of formData.entries()) {
        if (key === "attachment" && value instanceof File && value.size > 0) {
          attachmentFile = value;
        } else if (typeof value === "string") {
          rawPayload[key] = value;
        }
      }
    } else if (contentType.includes("application/json")) {
      const json = (await req.json()) as Record<string, unknown>;
      Object.assign(rawPayload, json);
    } else {
      return NextResponse.json(
        { ok: false, error: "Unsupported content format." },
        { status: 415 }
      );
    }

    // Spam honeypot check
    if (typeof rawPayload.websiteConfirm === "string" && rawPayload.websiteConfirm.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Unable to process submission." },
        { status: 400 }
      );
    }

    const validation = validateContactPayload(rawPayload as Partial<RawContactPayload>);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors: validation.fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Validate optional attachment using both MIME metadata and magic bytes
    let attachmentBytes: Uint8Array | null = null;
    let safeAttachmentExt: ".png" | ".jpg" | ".webp" | null = null;

    if (attachmentFile) {
      if (attachmentFile.size > MAX_SCREENSHOT_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            error: "Screenshot exceeds the 3 MB limit.",
            fieldErrors: {
              attachment: "Please upload an image smaller than 3 MB (PNG, JPEG, or WebP).",
            },
          },
          { status: 400 }
        );
      }

      if (
        !ALLOWED_SCREENSHOT_MIMES.includes(
          attachmentFile.type as (typeof ALLOWED_SCREENSHOT_MIMES)[number]
        )
      ) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unsupported attachment format.",
            fieldErrors: {
              attachment: "Only PNG, JPEG, and WebP screenshots are accepted.",
            },
          },
          { status: 400 }
        );
      }

      const arrayBuffer = await attachmentFile.arrayBuffer();
      attachmentBytes = new Uint8Array(arrayBuffer);
      safeAttachmentExt = detectImageExtensionFromMagic(attachmentBytes);
      if (!safeAttachmentExt) {
        return NextResponse.json(
          {
            ok: false,
            error: "Invalid image file contents.",
            fieldErrors: {
              attachment: "File signature did not match a valid PNG, JPEG, or WebP image.",
            },
          },
          { status: 400 }
        );
      }
    }

    // Duplicate submission prevention (client idempotency token or identical fingerprint within window)
    pruneSubmissionCache();
    const dedupeKey = data.submissionId
      ? `id:${data.submissionId}`
      : `hash:${createHash("sha256")
          .update(`${ip}|${data.email}|${data.category}|${data.subject}|${data.message}`)
          .digest("hex")}`;

    const existing = submissionCache.get(dedupeKey);
    if (existing) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: existing.referenceId,
          receivedAt: existing.receivedAt,
          duplicate: true,
        },
        { status: 200 }
      );
    }

    const referenceId = `RC-${randomUUID().slice(0, 8).toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const baseDir =
      process.env.CONTACT_SUBMISSIONS_DIR ||
      path.join(process.cwd(), ".contact-submissions");
    const attachmentsDir = path.join(baseDir, "attachments");

    await mkdir(attachmentsDir, { recursive: true, mode: 0o700 });

    let storedAttachmentFile: string | undefined;
    if (attachmentBytes && safeAttachmentExt) {
      storedAttachmentFile = `${referenceId}-screenshot${safeAttachmentExt}`;
      await writeFile(path.join(attachmentsDir, storedAttachmentFile), attachmentBytes, {
        mode: 0o600,
      });
    }

    const record = {
      referenceId,
      receivedAt,
      category: data.category,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      metadata: {
        platformId: data.platformId || undefined,
        platformName: data.platformName || undefined,
        pageUrl: data.pageUrl || undefined,
        deviceType: data.deviceType || undefined,
        browser: data.browser || undefined,
        stepsToReproduce: data.stepsToReproduce || undefined,
        expectedBehavior: data.expectedBehavior || undefined,
        actualBehavior: data.actualBehavior || undefined,
        requestedFeature: data.requestedFeature || undefined,
        featureBenefit: data.featureBenefit || undefined,
        requestedPlatformName: data.requestedPlatformName || undefined,
        requestedPlatformCategory: data.requestedPlatformCategory || undefined,
        officialPlatformUrl: data.officialPlatformUrl || undefined,
        requestedInterfaceType: data.requestedInterfaceType || undefined,
        intendedUse: data.intendedUse || undefined,
        interfaceElement: data.interfaceElement || undefined,
        organizationName: data.organizationName || undefined,
        website: data.website || undefined,
        collaborationType: data.collaborationType || undefined,
        legalInquiryType: data.legalInquiryType || undefined,
        attachmentFile: storedAttachmentFile,
      },
    };

    await appendFile(
      path.join(baseDir, "submissions.jsonl"),
      `${JSON.stringify(record)}\n`,
      { encoding: "utf8", mode: 0o600 }
    );

    submissionCache.set(dedupeKey, {
      referenceId,
      receivedAt,
      expiresAt: Date.now() + DEDUPE_WINDOW_MS,
    });

    await dispatchOptionalNotifications(referenceId, data, storedAttachmentFile);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[/api/contact] Unexpected failure:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "We could not process your request right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
