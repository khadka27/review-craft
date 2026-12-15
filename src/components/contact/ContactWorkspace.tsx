"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_CATEGORIES,
  CONTACT_CATEGORY_MAP,
  MAX_MESSAGE_LENGTH,
  MAX_SUBJECT_LENGTH,
  validateContactPayload,
  type ContactCategoryId,
  type RawContactPayload,
} from "@/lib/contact/schema";
import { ContactAttachment } from "./ContactAttachment";
import { ContactCategorySelector } from "./ContactCategorySelector";
import { ContactFailureBanner, ContactSuccessPanel } from "./ContactFormStatus";
import { useContactSupport } from "./ContactSupportContext";
import { DynamicContactFields } from "./DynamicContactFields";

const INPUT_CLASS =
  "h-11 sm:h-12 w-full rounded-[10px] border border-zinc-200 bg-white px-3.5 text-sm sm:text-[15px] text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-300 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20";

const ERROR_INPUT_CLASS =
  "h-11 sm:h-12 w-full rounded-[10px] border border-red-400 bg-red-50/30 px-3.5 text-sm sm:text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20";

function createSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getInitialValues(
  category: ContactCategoryId,
  platformId: string,
  platformName: string
): RawContactPayload {
  return {
    name: "",
    email: "",
    category,
    subject: "",
    message: "",
    submissionId: createSubmissionId(),
    websiteConfirm: "",
    platformId,
    platformName,
    pageUrl: "",
    deviceType: "",
    browser: "",
    stepsToReproduce: "",
    expectedBehavior: "",
    actualBehavior: "",
    requestedFeature: "",
    featureBenefit: "",
    requestedPlatformName: "",
    requestedPlatformCategory: "",
    officialPlatformUrl: "",
    requestedInterfaceType: "",
    intendedUse: "",
    interfaceElement: "",
    organizationName: "",
    website: "",
    collaborationType: "",
    legalInquiryType: "",
  };
}

export const ContactFormPanel: React.FC = () => {
  const { category, setCategory, platformId, platformName, setPlatform } =
    useContactSupport();

  const [values, setValues] = useState<RawContactPayload>(() =>
    getInitialValues(category, platformId, platformName)
  );
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentError, setAttachmentError] = useState<string | undefined>();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitErrorMsg, setSubmitErrorMsg] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  // Keep synchronized when category or platform changes from external selector/support pills
  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      category,
      platformId,
      platformName,
    }));
  }, [category, platformId, platformName]);

  const activeCategoryMeta = CONTACT_CATEGORY_MAP[category];
  const supportsAttachment =
    category === "bug-report" ||
    category === "technical-support" ||
    category === "design-feedback" ||
    category === "privacy-legal" ||
    category === "general";

  const handleFieldChange = <K extends keyof RawContactPayload>(
    key: K,
    val: RawContactPayload[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setFieldErrors((prev) => {
      if (!prev[key as string]) return prev;
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const handleCategoryChange = (nextCategory: ContactCategoryId) => {
    setCategory(nextCategory);
    setValues((prev) => ({ ...prev, category: nextCategory }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.category;
      delete next.stepsToReproduce;
      delete next.actualBehavior;
      delete next.requestedFeature;
      delete next.requestedPlatformName;
      delete next.intendedUse;
      delete next.interfaceElement;
      delete next.organizationName;
      delete next.legalInquiryType;
      delete next.message;
      return next;
    });
    if (submitState === "error") {
      setSubmitState("idle");
      setSubmitErrorMsg("");
    }
  };

  const focusFirstError = (errors: Record<string, string>) => {
    const firstKey = Object.keys(errors)[0];
    if (!firstKey || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>(`#${CSS.escape(firstKey)}`);
    el?.focus();
  };

  const submitForm = async () => {
    if (submitState === "submitting") return;

    if (attachmentError) {
      return;
    }

    const validation = validateContactPayload(values);
    if (!validation.valid) {
      setFieldErrors(validation.fieldErrors);
      setSubmitState("idle");
      focusFirstError(validation.fieldErrors);
      return;
    }

    setSubmitState("submitting");
    setSubmitErrorMsg("");
    setFieldErrors({});

    try {
      const formData = new FormData();
      Object.entries(validation.data).forEach(([k, v]) => {
        if (typeof v === "string" && v.length > 0) {
          formData.set(k, v);
        }
      });
      formData.set("category", validation.data.category);
      if (values.websiteConfirm) {
        formData.set("websiteConfirm", values.websiteConfirm);
      }
      if (attachment && supportsAttachment) {
        formData.set("attachment", attachment);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !body.ok) {
        if (body.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
          setFieldErrors(body.fieldErrors);
          focusFirstError(body.fieldErrors);
        }
        setSubmitState("error");
        setSubmitErrorMsg(
          body.error || "Please try again. Your entered information has been preserved."
        );
        return;
      }

      setReferenceId(body.referenceId || "");
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setSubmitErrorMsg(
        "A network error interrupted submission. Please verify your connection and retry."
      );
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submitForm();
  };

  const handleResetAfterSuccess = () => {
    setValues(getInitialValues(category, "", ""));
    setPlatform("", "");
    setAttachment(null);
    setAttachmentError(undefined);
    setFieldErrors({});
    setSubmitErrorMsg("");
    setReferenceId("");
    setSubmitState("idle");
  };

  if (submitState === "success") {
    return (
      <div
        id="contact-form-panel"
        className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8 lg:p-10"
      >
        <ContactSuccessPanel referenceId={referenceId} onReset={handleResetAfterSuccess} />
      </div>
    );
  }

  return (
    <div
      id="contact-form-panel"
      className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8 lg:p-10"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200/80 pb-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
            Send us a message
          </h2>
          <p className="text-sm text-zinc-600">
            Tell us a little about your inquiry so we can better understand how to help.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800">
          Topic: {activeCategoryMeta.shortLabel}
        </span>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
        {submitState === "error" && (
          <ContactFailureBanner
            message={submitErrorMsg}
            onRetry={() => void submitForm()}
          />
        )}

        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="websiteConfirm">Leave this field blank</label>
          <input
            id="websiteConfirm"
            name="websiteConfirm"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.websiteConfirm || ""}
            onChange={(e) => handleFieldChange("websiteConfirm", e.target.value)}
          />
        </div>

        {/* Name & Email */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Full name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              value={values.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "err-name" : undefined}
              className={fieldErrors.name ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            {fieldErrors.name && (
              <p id="err-name" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{fieldErrors.name}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Email address <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "err-email" : undefined}
              className={fieldErrors.email ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            {fieldErrors.email && (
              <p id="err-email" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{fieldErrors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Synchronized Topic Selector */}
        <div className="space-y-1.5">
          <label htmlFor="category" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Contact topic <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value as ContactCategoryId)}
            aria-invalid={Boolean(fieldErrors.category)}
            aria-describedby={fieldErrors.category ? "err-category" : undefined}
            className={fieldErrors.category ? ERROR_INPUT_CLASS : INPUT_CLASS}
          >
            {CONTACT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          {fieldErrors.category && (
            <p id="err-category" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{fieldErrors.category}</span>
            </p>
          )}
        </div>

        {/* Category-Specific Dynamic Fields */}
        <DynamicContactFields
          category={category}
          values={values}
          fieldErrors={fieldErrors}
          onFieldChange={handleFieldChange}
          onPlatformChange={(pid, pname) => {
            setPlatform(pid, pname);
            setValues((prev) => ({ ...prev, platformId: pid, platformName: pname }));
          }}
        />

        {/* Subject */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="subject" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Subject <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <span className="text-xs tabular-nums text-zinc-500">
              {values.subject.length} / {MAX_SUBJECT_LENGTH}
            </span>
          </div>
          <input
            id="subject"
            name="subject"
            type="text"
            maxLength={MAX_SUBJECT_LENGTH}
            required
            placeholder="Brief summary of your inquiry"
            value={values.subject}
            onChange={(e) => handleFieldChange("subject", e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "err-subject" : undefined}
            className={fieldErrors.subject ? ERROR_INPUT_CLASS : INPUT_CLASS}
          />
          {fieldErrors.subject && (
            <p id="err-subject" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{fieldErrors.subject}</span>
            </p>
          )}
        </div>

        {/* Dynamic Message Textarea */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="message" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              {activeCategoryMeta.messageLabel}{" "}
              <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <span
              id="message-counter"
              aria-live="polite"
              className="text-xs tabular-nums text-zinc-500"
            >
              {values.message.length} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            id="message"
            name="message"
            required
            maxLength={MAX_MESSAGE_LENGTH}
            placeholder={activeCategoryMeta.messagePlaceholder}
            value={values.message}
            onChange={(e) => handleFieldChange("message", e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? "err-message message-counter" : "message-counter"
            }
            className={`min-h-[140px] w-full rounded-[10px] border bg-white p-3.5 text-sm sm:text-[15px] text-zinc-900 placeholder:text-zinc-400 transition-colors focus:outline-none focus:ring-2 ${
              fieldErrors.message
                ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500/20"
                : "border-zinc-200 hover:border-zinc-300 focus:border-violet-600 focus:ring-violet-600/20"
            }`}
          />
          {fieldErrors.message && (
            <p id="err-message" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{fieldErrors.message}</span>
            </p>
          )}
        </div>

        {/* Optional Screenshot Upload */}
        {supportsAttachment && (
          <ContactAttachment
            file={attachment}
            error={attachmentError || fieldErrors.attachment}
            disabled={submitState === "submitting"}
            onChange={(file, err) => {
              setAttachment(file);
              setAttachmentError(err);
              setFieldErrors((prev) => {
                if (!prev.attachment) return prev;
                const next = { ...prev };
                delete next.attachment;
                return next;
              });
            }}
          />
        )}

        {/* Privacy Notice */}
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 text-xs leading-relaxed text-zinc-600 flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-violet-700 mt-0.5" aria-hidden="true" />
          <p>
            By submitting this form, you acknowledge that your information will be handled
            according to our{" "}
            <Link href="/privacy-policy" className="font-medium text-violet-700 hover:underline">
              Privacy Policy
            </Link>
            . Please avoid submitting passwords or sensitive financial details.
          </p>
        </div>

        {/* Submit Button */}
        <div className="pt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
          >
            {submitState === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending message...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send message</span>
              </>
            )}
          </button>

          <p className="text-xs text-zinc-500">
            Minimum {activeCategoryMeta.minMessageLength} characters in message
          </p>
        </div>
      </form>
    </div>
  );
};

export const ContactWorkspace: React.FC = () => {
  const { category, setCategory } = useContactSupport();

  return (
    <section
      aria-label="Contact and support workspace"
      className="bg-zinc-50/60 py-10 sm:py-16 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left column ~40% (5/12 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <ContactCategorySelector
              selectedCategory={category}
              onSelectCategory={(next) => {
                setCategory(next);
              }}
            />

            <div className="rounded-xl border border-zinc-200/90 bg-white p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-violet-700">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm font-semibold text-zinc-900">Direct Email Channel</h3>
                  <a
                    href="mailto:support@fakereviewgenerator.com"
                    className="block truncate text-sm font-medium text-violet-700 hover:underline"
                  >
                    support@fakereviewgenerator.com
                  </a>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Response times depend on the nature of your inquiry and support availability.
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-200/80 pt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-1 text-zinc-700 hover:text-violet-700"
                >
                  Browse UI Guides
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/platforms"
                  className="inline-flex items-center gap-1 text-zinc-700 hover:text-violet-700"
                >
                  All Platforms
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/acceptable-use"
                  className="inline-flex items-center gap-1 text-zinc-700 hover:text-violet-700"
                >
                  Acceptable Use
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right column ~60% (7/12 cols) */}
          <div className="lg:col-span-7">
            <ContactFormPanel />
          </div>
        </div>
      </div>
    </section>
  );
};
