export type PlatformCategory =
  | "business-reviews"
  | "social-media"
  | "ecommerce"
  | "software"
  | "employment"
  | "local-services"
  | "travel"
  | "entertainment"
  | "messaging"
  | "financial-sandbox"
  | "invoices"
  | "generic";

export type MeasurementSource = "measured-doc" | "estimated-ui";

export interface PlatformDesignTokens {
  platformId: string;
  referenceUrl: string;
  inspectionDate: string;
  interfaceVersion: string;
  measurementSource: MeasurementSource;
  typography: {
    fontFamily: string;
    headingSize: number;
    bodySize: number;
    captionSize: number;
    lineHeight: number;
    fontWeights: {
      regular: number;
      medium: number;
      semibold: number;
      bold: number;
    };
  };
  colors: {
    background: string;
    surface: string;
    secondarySurface?: string;
    primary: string;
    accent?: string;
    text: string;
    secondaryText: string;
    border: string;
    incomingBubble?: string;
    outgoingBubble?: string;
    incomingText?: string;
    outgoingText?: string;
    starColor?: string;
  };
  darkColors?: {
    background: string;
    surface: string;
    secondarySurface?: string;
    primary: string;
    accent?: string;
    text: string;
    secondaryText: string;
    border: string;
    incomingBubble?: string;
    outgoingBubble?: string;
    incomingText?: string;
    outgoingText?: string;
    starColor?: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  dimensions: {
    avatar: number;
    icon: number;
    header: number;
    composer?: number;
  };
  radius: {
    card: number;
    bubble?: number;
    avatar: number;
    button: number;
  };
  theme: "light" | "dark";
}

export interface PlatformRegistryEntry {
  id: string;
  slug: string;
  name: string;
  category: PlatformCategory;
  kind: "review" | "chat" | "payment" | "bill";
  route: string;
  referenceUrl: string;
  inspectionDate: string;
  supportedThemes: Array<"light" | "dark">;
  defaultDeviceId: string;
  hasRatings?: boolean;
  hasMedia?: boolean;
  isFinancialSandbox?: boolean;
  isRegionalVariant?: string;
  summary: string;
}
