"use client";

import React from "react";
import { AlertCircle } from "lucide-react";
import { CATEGORY_LABELS } from "@/config/platforms";
import type { ContactCategoryId, RawContactPayload } from "@/lib/contact/schema";
import { PlatformSearchSelect } from "./PlatformSearchSelect";

interface DynamicContactFieldsProps {
  category: ContactCategoryId;
  values: RawContactPayload;
  fieldErrors: Record<string, string>;
  onFieldChange: <K extends keyof RawContactPayload>(
    key: K,
    value: RawContactPayload[K]
  ) => void;
  onPlatformChange: (platformId: string, platformName: string) => void;
}

const INPUT_CLASS =
  "h-11 sm:h-12 w-full rounded-[10px] border border-zinc-200 bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-300 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20";

const ERROR_INPUT_CLASS =
  "h-11 sm:h-12 w-full rounded-[10px] border border-red-400 bg-red-50/30 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20";

const TEXTAREA_CLASS =
  "min-h-[96px] w-full rounded-[10px] border border-zinc-200 bg-white p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-300 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20";

const ERROR_TEXTAREA_CLASS =
  "min-h-[96px] w-full rounded-[10px] border border-red-400 bg-red-50/30 p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20";

function FieldError({ message, id }: { message?: string; id: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export const DynamicContactFields: React.FC<DynamicContactFieldsProps> = ({
  category,
  values,
  fieldErrors,
  onFieldChange,
  onPlatformChange,
}) => {
  if (category === "technical-support") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Technical Context
        </p>

        <PlatformSearchSelect
          label="Affected tool or platform"
          value={values.platformId || ""}
          onChange={onPlatformChange}
        />

        <div className="space-y-1.5">
          <label htmlFor="pageUrl" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Page URL <span className="font-normal text-zinc-500">(optional)</span>
          </label>
          <input
            id="pageUrl"
            type="url"
            value={values.pageUrl || ""}
            onChange={(e) => onFieldChange("pageUrl", e.target.value)}
            placeholder="https://fakereviewgenerator.com/platform/google"
            aria-invalid={Boolean(fieldErrors.pageUrl)}
            aria-describedby={fieldErrors.pageUrl ? "err-pageUrl" : undefined}
            className={fieldErrors.pageUrl ? ERROR_INPUT_CLASS : INPUT_CLASS}
          />
          <FieldError id="err-pageUrl" message={fieldErrors.pageUrl} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="deviceType" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Device type
            </label>
            <select
              id="deviceType"
              value={values.deviceType || ""}
              onChange={(e) => onFieldChange("deviceType", e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">Select device...</option>
              <option value="Mobile">Mobile phone</option>
              <option value="Tablet">Tablet</option>
              <option value="Desktop">Desktop / Laptop</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="browser" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Browser
            </label>
            <input
              id="browser"
              type="text"
              value={values.browser || ""}
              onChange={(e) => onFieldChange("browser", e.target.value)}
              placeholder="e.g. Chrome 131, Safari iOS"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>
    );
  }

  if (category === "bug-report") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Bug Reproduction Details
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PlatformSearchSelect
            label="Affected platform"
            value={values.platformId || ""}
            onChange={onPlatformChange}
          />

          <div className="space-y-1.5">
            <label htmlFor="pageUrl" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Page URL <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <input
              id="pageUrl"
              type="url"
              value={values.pageUrl || ""}
              onChange={(e) => onFieldChange("pageUrl", e.target.value)}
              placeholder="https://fakereviewgenerator.com/..."
              aria-invalid={Boolean(fieldErrors.pageUrl)}
              aria-describedby={fieldErrors.pageUrl ? "err-pageUrl" : undefined}
              className={fieldErrors.pageUrl ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            <FieldError id="err-pageUrl" message={fieldErrors.pageUrl} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="stepsToReproduce" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Steps to reproduce <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="stepsToReproduce"
            value={values.stepsToReproduce || ""}
            onChange={(e) => onFieldChange("stepsToReproduce", e.target.value)}
            placeholder={"1. Open platform tool\n2. Change preview mode\n3. Click export..."}
            aria-invalid={Boolean(fieldErrors.stepsToReproduce)}
            aria-describedby={fieldErrors.stepsToReproduce ? "err-stepsToReproduce" : undefined}
            className={fieldErrors.stepsToReproduce ? ERROR_TEXTAREA_CLASS : TEXTAREA_CLASS}
          />
          <FieldError id="err-stepsToReproduce" message={fieldErrors.stepsToReproduce} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="expectedBehavior" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Expected behavior <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <textarea
              id="expectedBehavior"
              value={values.expectedBehavior || ""}
              onChange={(e) => onFieldChange("expectedBehavior", e.target.value)}
              placeholder="What should happen instead?"
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="actualBehavior" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Actual behavior <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <textarea
              id="actualBehavior"
              value={values.actualBehavior || ""}
              onChange={(e) => onFieldChange("actualBehavior", e.target.value)}
              placeholder="Describe what broke or displayed incorrectly..."
              aria-invalid={Boolean(fieldErrors.actualBehavior)}
              aria-describedby={fieldErrors.actualBehavior ? "err-actualBehavior" : undefined}
              className={fieldErrors.actualBehavior ? ERROR_TEXTAREA_CLASS : TEXTAREA_CLASS}
            />
            <FieldError id="err-actualBehavior" message={fieldErrors.actualBehavior} />
          </div>
        </div>
      </div>
    );
  }

  if (category === "feature-request") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Feature Suggestion
        </p>

        <PlatformSearchSelect
          label="Related tool"
          value={values.platformId || ""}
          onChange={onPlatformChange}
        />

        <div className="space-y-1.5">
          <label htmlFor="requestedFeature" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Requested feature <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="requestedFeature"
            type="text"
            value={values.requestedFeature || ""}
            onChange={(e) => onFieldChange("requestedFeature", e.target.value)}
            placeholder="e.g. Custom dark-mode export background presets"
            aria-invalid={Boolean(fieldErrors.requestedFeature)}
            aria-describedby={fieldErrors.requestedFeature ? "err-requestedFeature" : undefined}
            className={fieldErrors.requestedFeature ? ERROR_INPUT_CLASS : INPUT_CLASS}
          />
          <FieldError id="err-requestedFeature" message={fieldErrors.requestedFeature} />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="featureBenefit" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Why this feature would be useful <span className="font-normal text-zinc-500">(optional)</span>
          </label>
          <textarea
            id="featureBenefit"
            value={values.featureBenefit || ""}
            onChange={(e) => onFieldChange("featureBenefit", e.target.value)}
            placeholder="Explain how this helps your design, testing, or classroom workflow..."
            className={TEXTAREA_CLASS}
          />
        </div>
      </div>
    );
  }

  if (category === "request-platform") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          New Platform Specification
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="requestedPlatformName" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Platform name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="requestedPlatformName"
              type="text"
              value={values.requestedPlatformName || ""}
              onChange={(e) => onFieldChange("requestedPlatformName", e.target.value)}
              placeholder="e.g. Notion, Rakuten, Mercado Libre"
              aria-invalid={Boolean(fieldErrors.requestedPlatformName)}
              aria-describedby={
                fieldErrors.requestedPlatformName ? "err-requestedPlatformName" : undefined
              }
              className={fieldErrors.requestedPlatformName ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            <FieldError
              id="err-requestedPlatformName"
              message={fieldErrors.requestedPlatformName}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="requestedPlatformCategory" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Platform category
            </label>
            <select
              id="requestedPlatformCategory"
              value={values.requestedPlatformCategory || ""}
              onChange={(e) => onFieldChange("requestedPlatformCategory", e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">Select category...</option>
              {Object.entries(CATEGORY_LABELS).map(([k, lbl]) => (
                <option key={k} value={lbl}>
                  {lbl}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="officialPlatformUrl" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Official platform URL <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <input
              id="officialPlatformUrl"
              type="url"
              value={values.officialPlatformUrl || ""}
              onChange={(e) => onFieldChange("officialPlatformUrl", e.target.value)}
              placeholder="https://example.com"
              aria-invalid={Boolean(fieldErrors.officialPlatformUrl)}
              aria-describedby={
                fieldErrors.officialPlatformUrl ? "err-officialPlatformUrl" : undefined
              }
              className={fieldErrors.officialPlatformUrl ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            <FieldError id="err-officialPlatformUrl" message={fieldErrors.officialPlatformUrl} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="requestedInterfaceType" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Requested interface type
            </label>
            <input
              id="requestedInterfaceType"
              type="text"
              value={values.requestedInterfaceType || ""}
              onChange={(e) => onFieldChange("requestedInterfaceType", e.target.value)}
              placeholder="e.g. Product review card, chat thread"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="intendedUse" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Intended design or educational use <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="intendedUse"
            value={values.intendedUse || ""}
            onChange={(e) => onFieldChange("intendedUse", e.target.value)}
            placeholder="Describe how you plan to use this UI prototype for design, QA testing, or coursework..."
            aria-invalid={Boolean(fieldErrors.intendedUse)}
            aria-describedby={fieldErrors.intendedUse ? "err-intendedUse" : undefined}
            className={fieldErrors.intendedUse ? ERROR_TEXTAREA_CLASS : TEXTAREA_CLASS}
          />
          <FieldError id="err-intendedUse" message={fieldErrors.intendedUse} />
        </div>
      </div>
    );
  }

  if (category === "design-feedback") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Layout &amp; Typography Context
        </p>

        <PlatformSearchSelect
          label="Related platform"
          value={values.platformId || ""}
          onChange={onPlatformChange}
        />

        <div className="space-y-1.5">
          <label htmlFor="interfaceElement" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Interface element <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="interfaceElement"
            type="text"
            value={values.interfaceElement || ""}
            onChange={(e) => onFieldChange("interfaceElement", e.target.value)}
            placeholder="e.g. Brand logo mark, star rating spacing, header typography"
            aria-invalid={Boolean(fieldErrors.interfaceElement)}
            aria-describedby={fieldErrors.interfaceElement ? "err-interfaceElement" : undefined}
            className={fieldErrors.interfaceElement ? ERROR_INPUT_CLASS : INPUT_CLASS}
          />
          <FieldError id="err-interfaceElement" message={fieldErrors.interfaceElement} />
        </div>
      </div>
    );
  }

  if (category === "partnership") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Organization Details
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="organizationName" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Organization name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="organizationName"
              type="text"
              value={values.organizationName || ""}
              onChange={(e) => onFieldChange("organizationName", e.target.value)}
              placeholder="Your company, school, or studio"
              aria-invalid={Boolean(fieldErrors.organizationName)}
              aria-describedby={fieldErrors.organizationName ? "err-organizationName" : undefined}
              className={fieldErrors.organizationName ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            <FieldError id="err-organizationName" message={fieldErrors.organizationName} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="website" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Website <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <input
              id="website"
              type="url"
              value={values.website || ""}
              onChange={(e) => onFieldChange("website", e.target.value)}
              placeholder="https://organization.com"
              aria-invalid={Boolean(fieldErrors.website)}
              aria-describedby={fieldErrors.website ? "err-website" : undefined}
              className={fieldErrors.website ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            <FieldError id="err-website" message={fieldErrors.website} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="collaborationType" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
            Type of collaboration
          </label>
          <select
            id="collaborationType"
            value={values.collaborationType || ""}
            onChange={(e) => onFieldChange("collaborationType", e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">Select type...</option>
            <option value="Educational / Classroom Collaboration">
              Educational / Classroom Collaboration
            </option>
            <option value="Design Resource or Research">Design Resource or Research</option>
            <option value="Product Integration">Product Integration</option>
            <option value="Sponsorship / Media">Sponsorship / Media</option>
            <option value="Other Partnership">Other Partnership</option>
          </select>
        </div>
      </div>
    );
  }

  if (category === "privacy-legal") {
    return (
      <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Policy &amp; Legal Scope
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="legalInquiryType" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Inquiry type <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="legalInquiryType"
              value={values.legalInquiryType || ""}
              onChange={(e) => onFieldChange("legalInquiryType", e.target.value)}
              aria-invalid={Boolean(fieldErrors.legalInquiryType)}
              aria-describedby={fieldErrors.legalInquiryType ? "err-legalInquiryType" : undefined}
              className={fieldErrors.legalInquiryType ? ERROR_INPUT_CLASS : INPUT_CLASS}
            >
              <option value="">Select inquiry type...</option>
              <option value="Privacy & Data Request">Privacy &amp; Data Request</option>
              <option value="Acceptable Use / Misuse Report">
                Acceptable Use / Misuse Report
              </option>
              <option value="Trademark or Brand Identity Notice">
                Trademark or Brand Identity Notice
              </option>
              <option value="Copyright / Content Removal">Copyright / Content Removal</option>
              <option value="Terms & Policies Question">Terms &amp; Policies Question</option>
            </select>
            <FieldError id="err-legalInquiryType" message={fieldErrors.legalInquiryType} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pageUrl" className="block text-[13px] font-medium text-zinc-900 sm:text-sm">
              Relevant page URL <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <input
              id="pageUrl"
              type="url"
              value={values.pageUrl || ""}
              onChange={(e) => onFieldChange("pageUrl", e.target.value)}
              placeholder="https://fakereviewgenerator.com/..."
              aria-invalid={Boolean(fieldErrors.pageUrl)}
              aria-describedby={fieldErrors.pageUrl ? "err-pageUrl" : undefined}
              className={fieldErrors.pageUrl ? ERROR_INPUT_CLASS : INPUT_CLASS}
            />
            <FieldError id="err-pageUrl" message={fieldErrors.pageUrl} />
          </div>
        </div>
      </div>
    );
  }

  // General Inquiry
  return (
    <PlatformSearchSelect
      label="Related platform or tool (optional)"
      value={values.platformId || ""}
      onChange={onPlatformChange}
    />
  );
};
