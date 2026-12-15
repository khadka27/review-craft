"use client";

import React from "react";
import { ContactSupportProvider } from "./contact/ContactSupportContext";
import { ContactFormPanel } from "./contact/ContactWorkspace";

export function ContactForm() {
  return (
    <ContactSupportProvider>
      <ContactFormPanel />
    </ContactSupportProvider>
  );
}
