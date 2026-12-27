import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getIndexNowKey,
  isIndexNowEnabled,
  submitToIndexNow,
} from "@/lib/indexnow";
import { getSiteOrigin } from "@/lib/seo/site";
import sitemap from "@/app/sitemap";

export const dynamic = "force-dynamic";

function timingSafeSecretMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

/**
 * GET /api/indexnow
 * Returns non-sensitive configuration status.
 */
export async function GET() {
  const siteUrl = getSiteOrigin();
  const host = new URL(siteUrl).hostname;

  return NextResponse.json({
    status: isIndexNowEnabled() ? "enabled" : "dry-run",
    enabled: isIndexNowEnabled(),
    host,
    keyConfigured: Boolean(getIndexNowKey()),
  });
}

/**
 * POST /api/indexnow
 * Authenticated endpoint for IndexNow URL submission or dry-run validation.
 * Requires Authorization: Bearer <INDEXNOW_SECRET_TOKEN>.
 */
export async function POST(req: NextRequest) {
  try {
    const expectedSecret = process.env.INDEXNOW_SECRET_TOKEN;
    if (!expectedSecret) {
      return NextResponse.json(
        {
          error:
            "IndexNow API authentication is not configured (INDEXNOW_SECRET_TOKEN missing).",
        },
        { status: 503 }
      );
    }

    const authHeader = req.headers.get("authorization") || "";
    const bearerToken = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!bearerToken || !timingSafeSecretMatch(bearerToken, expectedSecret)) {
      return NextResponse.json(
        { error: "Unauthorized. Provide Authorization: Bearer <INDEXNOW_SECRET_TOKEN>." },
        { status: 401 }
      );
    }

    let body: {
      urls?: string[];
      all?: boolean;
      dryRun?: boolean;
      force?: boolean;
    } = {};

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        {
          error:
            "Invalid JSON request body. Expected { urls?: string[], all?: boolean, dryRun?: boolean }.",
        },
        { status: 400 }
      );
    }

    let urlsToSubmit: string[] = [];
    const lastModifiedByUrl: Record<string, string> = {};

    if (body.all) {
      for (const entry of sitemap()) {
        urlsToSubmit.push(entry.url);
        if (entry.lastModified) {
          lastModifiedByUrl[entry.url] = new Date(entry.lastModified).toISOString();
        }
      }
    } else if (Array.isArray(body.urls) && body.urls.length > 0) {
      urlsToSubmit = body.urls;
    } else {
      return NextResponse.json(
        { error: "Provide a non-empty 'urls' array or set 'all': true." },
        { status: 400 }
      );
    }

    const result = await submitToIndexNow(urlsToSubmit, {
      dryRun: body.dryRun ?? !isIndexNowEnabled(),
      force: Boolean(body.force),
      lastModifiedByUrl,
    });

    return NextResponse.json(result);
  } catch (error: unknown) {
    const errMessage =
      error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errMessage }, { status: 500 });
  }
}
