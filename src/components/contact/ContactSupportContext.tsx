"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { ContactCategoryId } from "@/lib/contact/schema";

interface ContactSupportContextValue {
  category: ContactCategoryId;
  setCategory: (category: ContactCategoryId) => void;
  platformId: string;
  platformName: string;
  setPlatform: (id: string, name: string) => void;
  selectPlatformForSupport: (id: string, name: string) => void;
}

const ContactSupportContext = createContext<ContactSupportContextValue | null>(null);

export const ContactSupportProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [category, setCategory] = useState<ContactCategoryId>("technical-support");
  const [platformId, setPlatformId] = useState<string>("");
  const [platformName, setPlatformName] = useState<string>("");

  const setPlatform = useCallback((id: string, name: string) => {
    setPlatformId(id);
    setPlatformName(name);
  }, []);

  const selectPlatformForSupport = useCallback((id: string, name: string) => {
    setPlatformId(id);
    setPlatformName(name);
    setCategory((prev) =>
      prev === "bug-report" || prev === "technical-support" || prev === "design-feedback"
        ? prev
        : "bug-report"
    );

    const formEl = document.getElementById("contact-form-panel");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <ContactSupportContext.Provider
      value={{
        category,
        setCategory,
        platformId,
        platformName,
        setPlatform,
        selectPlatformForSupport,
      }}
    >
      {children}
    </ContactSupportContext.Provider>
  );
};

export function useContactSupport(): ContactSupportContextValue {
  const ctx = useContext(ContactSupportContext);
  if (!ctx) {
    throw new Error("useContactSupport must be used inside ContactSupportProvider");
  }
  return ctx;
}
