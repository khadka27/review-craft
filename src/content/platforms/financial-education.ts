import type { PaymentPlatform } from "@/types/payment";
import type { BillPlatform } from "@/types/bill";
import type { SeoPlatformContent } from "@/content/types";

const LAST_REVIEWED = "2026-12-15";

interface FinancialSeed {
  name: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroDescription: string;
  regionLabel: string;
  officialVerificationChannel: string;
  referenceFieldLabel: string;
  scamRedFlagNote: string;
  siblingSlugs: [PaymentPlatform, PaymentPlatform];
}

const FINANCIAL_SEEDS: Record<PaymentPlatform, FinancialSeed> = {
  phonepay: {
    name: "PhonePe Receipt Layout & Verification Guide",
    seoTitle: "PhonePe Payment Verification & Receipt Layout Guide | ReviewCraft",
    metaDescription:
      "Learn how PhonePe confirmation UI screens work, verify genuine UPI settlements via UTR numbers, and prototype sample wallet states safely in design sandboxes.",
    h1: "PhonePe Payment Verification & UI Layout Guide",
    heroDescription:
      "Explore PhonePe confirmation layout anatomy, verify authentic UPI ledger credits using 12-digit UTR numbers, and test sample payment screens safely.",
    regionLabel: "India (INR / UPI)",
    officialVerificationChannel: "PhonePe Business App History or Linked Bank SMS/Passbook",
    referenceFieldLabel: "12-digit UTR / Transaction ID",
    scamRedFlagNote:
      "Never hand over goods solely because a buyer shows a static receipt graphic - confirm settled funds inside your bank or merchant dashboard.",
    siblingSlugs: ["phonepe", "upi"],
  },
  phonepe: {
    name: "PhonePe UPI Settlement & Safety Guide",
    seoTitle: "PhonePe UPI Verification & Fraud Prevention Guide | ReviewCraft",
    metaDescription:
      "Verify genuine PhonePe UPI payments, spot common tampered screenshot tricks using NPCI UTR checks, and build safe  fintech UI prototypes.",
    h1: "PhonePe UPI Verification & Fraud Prevention Guide",
    heroDescription:
      "Step-by-step guide to verifying genuine PhonePe UPI credits, checking 12-digit NPCI UTR numbers, and designing  fintech sandbox screens.",
    regionLabel: "India (NPCI / UPI)",
    officialVerificationChannel: "Direct Bank Statement or PhonePe Soundbox / Merchant Dashboard",
    referenceFieldLabel: "12-digit NPCI UTR Reference",
    scamRedFlagNote:
      "Mismatched timestamps, edited font weights, or unverified UPI IDs inside static images should always be cross-checked against your bank's live ledger.",
    siblingSlugs: ["phonepay", "paytm"],
  },
  paytm: {
    name: "Paytm Transaction Verification Guide",
    seoTitle: "Paytm Transaction Verification & Safety Guide | ReviewCraft",
    metaDescription:
      "Understand how to verify legitimate Paytm UPI and Wallet settlements using Order IDs and build  payment UX mockups responsibly.",
    h1: "Paytm Transaction Verification & UI Guide",
    heroDescription:
      "Learn how to authenticate Paytm settlements using Order IDs and bank SMS alerts, while testing sample wallet confirmation states in UI design.",
    regionLabel: "India (Paytm / UPI)",
    officialVerificationChannel: "Paytm for Business Settlement Tab",
    referenceFieldLabel: "Paytm Order ID & Bank UTR",
    scamRedFlagNote:
      "Paytm settlement confirmations appear in your merchant app within seconds; rely on live app state rather than forwarded screenshots.",
    siblingSlugs: ["phonepe", "googlepay"],
  },
  upi: {
    name: "UPI Payment Verification & Fraud Prevention",
    seoTitle: "UPI Payment Verification & Fraud Prevention Guide | ReviewCraft",
    metaDescription:
      "Protect merchants and buyers with genuine UPI verification checks: 12-digit UTR lookup, collect-request awareness, and safe sandbox UI demos.",
    h1: "UPI Payment Verification & Fraud Prevention",
    heroDescription:
      "Learn how NPCI Unified Payments Interface (UPI) receipts verify transactions via 12-digit UTR codes and test UI states safely in a browser sandbox.",
    regionLabel: "India (NPCI)",
    officialVerificationChannel: "Bank Mobile App Passbook / Live UPI Collect Alert",
    referenceFieldLabel: "12-digit Unique Transaction Reference (UTR)",
    scamRedFlagNote:
      "Entering your UPI PIN always sends money out - you never enter a PIN to receive funds.",
    siblingSlugs: ["bhim", "phonepe"],
  },
  googlepay: {
    name: "Google Pay Payment Safety & Verification",
    seoTitle: "Google Pay Payment Safety & Verification Guide | ReviewCraft",
    metaDescription:
      "Learn how Google Pay transaction verification works, inspect Google Transaction IDs safely, and prototype wallet checkout UX screens for design decks.",
    h1: "Google Pay Payment Safety & UI Guide",
    heroDescription:
      "Understand how genuine Google Pay receipts display Google Transaction IDs and UPI references, plus explore clean wallet UI patterns for prototypes.",
    regionLabel: "Global / US & India",
    officialVerificationChannel: "Google Pay Business Console / Bank Ledger",
    referenceFieldLabel: "Google Transaction ID / UPI Ref No.",
    scamRedFlagNote:
      "Confirm actual balance increase in your destination bank account before releasing items or services.",
    siblingSlugs: ["googlewallet", "gpay"],
  },
  gpay: {
    name: "GPay India UPI Verification Guide",
    seoTitle: "GPay UPI Verification & Safety Walkthrough | ReviewCraft",
    metaDescription:
      "Verify genuine GPay India UPI transfers through bank credits and UPI Transaction IDs while safely prototyping wallet states for fintech UX reviews.",
    h1: "GPay UPI Verification & Sandbox UI Guide",
    heroDescription:
      "Inspect GPay India confirmation anatomy, learn authentic UPI verification practices, and prototype fintech interfaces without exposing real bank records.",
    regionLabel: "India (GPay UPI)",
    officialVerificationChannel: "GPay Business / Linked Savings Passbook",
    referenceFieldLabel: "12-digit UPI Transaction ID",
    scamRedFlagNote:
      "Never approve unexpected 'Collect' requests to claim refunds or lottery prizes.",
    siblingSlugs: ["googlepay", "phonepe"],
  },
  bhim: {
    name: "BHIM App Safety & NPCI Verification Guide",
    seoTitle: "BHIM UPI Verification & Sandbox Design Guide | ReviewCraft",
    metaDescription:
      "Verify genuine BHIM NPCI UPI settlements cleanly using official transaction references and test accessible government/banking UI workflows.",
    h1: "BHIM UPI Verification & Interface Guide",
    heroDescription:
      "Examine BHIM (Bharat Interface for Money) layout anatomy, official UTR verification steps, and accessible mobile fintech design tokens.",
    regionLabel: "India (NPCI BHIM)",
    officialVerificationChannel: "BHIM App Transaction History",
    referenceFieldLabel: "NPCI Ref / 12-digit UTR",
    scamRedFlagNote:
      "Verify VPA endings (`@upi`) inside your own device history rather than trusting external images.",
    siblingSlugs: ["upi", "paytm"],
  },
  googlewallet: {
    name: "Google Wallet Sandbox UI Design Guide",
    seoTitle: "Google Wallet Sandbox UI Design & Safety Guide | ReviewCraft",
    metaDescription:
      "Prototype Material 3 Google Wallet pass cards, tap-to-pay states, and sample loyalty/payment flows for Android design teams.",
    h1: "Google Wallet Sandbox UI Design Guide",
    heroDescription:
      "Explore Google Wallet Material 3 pass hierarchy, contactless confirmation states, and Android fintech prototyping best practices.",
    regionLabel: "Global (Android Material 3)",
    officialVerificationChannel: "Google Wallet Activity Feed & Issuing Bank App",
    referenceFieldLabel: "Virtual Card Last 4 & Merchant Auth",
    scamRedFlagNote:
      "Tap-to-pay NFC tokens stay masked behind tokenized virtual digits on real devices.",
    siblingSlugs: ["googlepay", "applepay"],
  },
  applepay: {
    name: "Apple Pay Sandbox Interface Design",
    seoTitle: "Apple Pay Sandbox Interface Design & Safety Guide | ReviewCraft",
    metaDescription:
      "Design Human Interface compliant Apple Pay payment sheets and Apple Cash confirmation states cleanly for iOS app prototypes and UX testing.",
    h1: "Apple Pay Sandbox Interface & UI Guide",
    heroDescription:
      "Study Apple Pay iOS sheet typography, Apple Cash confirmation geometry, and fraud-awareness checks for mobile commerce teams.",
    regionLabel: "Global (iOS Apple Pay)",
    officialVerificationChannel: "Apple Wallet Transaction Feed & Card Issuer App",
    referenceFieldLabel: "Device Account Number & Pass ID",
    scamRedFlagNote:
      "Authentic Apple Cash transfers settle inside the Wallet app immediately and cannot be bypassed with forwarded images.",
    siblingSlugs: ["googlewallet", "stripe"],
  },
  cashapp: {
    name: "Cash App Payment Verification & Safety",
    seoTitle: "Cash App Payment Verification & Fraud Awareness Guide | ReviewCraft",
    metaDescription:
      "Learn how to spot fake Cash App screenshots, verify real $cashtag settlements in the Activity tab, and test  fintech layouts safely.",
    h1: "Cash App Payment Verification & Safety Guide",
    heroDescription:
      "Identify red flags in suspicious Cash App payment images, verify genuine $cashtag credits, and explore clean emerald fintech UI states in a sandbox.",
    regionLabel: "United States & UK",
    officialVerificationChannel: "Cash App Activity Tab ($cashtag Ledger)",
    referenceFieldLabel: "Cash App Receipt URL / Identifier",
    scamRedFlagNote:
      "Scammers often send fake 'pending clearance fee' emails claiming you must deposit funds first - Cash App never charges an unlocking fee to receive money.",
    siblingSlugs: ["venmo", "zelle"],
  },
  venmo: {
    name: "Venmo Transaction Verification Guide",
    seoTitle: "Venmo Transaction Verification & Safety Guide | ReviewCraft",
    metaDescription:
      "Learn how to verify real Venmo transfers inside your live feed, avoid social-payment screenshot scams, and prototype clean fintech cards.",
    h1: "Venmo Transaction Verification & Safety Guide",
    heroDescription:
      "Verify legitimate Venmo payments directly inside your app feed, recognize common marketplace scams, and explore social payment UX patterns safely.",
    regionLabel: "United States",
    officialVerificationChannel: "Official Venmo App Statements & Balance",
    referenceFieldLabel: "Venmo Transfer ID & Recipient Handle",
    scamRedFlagNote:
      "Always log directly into your own Venmo app rather than trusting texted or emailed confirmation links.",
    siblingSlugs: ["cashapp", "paypal"],
  },
  stripe: {
    name: "Stripe Test Mode & Payment UI Design",
    seoTitle: "Stripe Test Mode & Payment UI Design Guide | ReviewCraft",
    metaDescription:
      "Prototype clean SaaS and e-commerce Stripe checkout receipts for Figma specs, webhook QA training, and developer documentation.",
    h1: "Stripe Test Mode & Payment UI Design Guide",
    heroDescription:
      "Explore crisp SaaS billing confirmation design, understand Stripe PaymentIntent verification, and prototype test-mode checkout states cleanly.",
    regionLabel: "Global (SaaS & E-Commerce)",
    officialVerificationChannel: "Stripe Dashboard Payments / PaymentIntent API Status",
    referenceFieldLabel: "PaymentIntent (`pi_...`) & Receipt Number",
    scamRedFlagNote:
      "Production apps verify checkout completion strictly through signed Stripe webhooks rather than client UI screenshots.",
    siblingSlugs: ["paypal", "applepay"],
  },
  fonepay: {
    name: "Fonepay Transaction Verification Guide",
    seoTitle: "Fonepay QR Verification & Fintech UI Guide | ReviewCraft",
    metaDescription:
      "Understand Fonepay NPR merchant QR settlement verification, check trace IDs in banking apps, and design  Nepal fintech UI states.",
    h1: "Fonepay QR Transaction Verification Guide",
    heroDescription:
      "Learn how Nepalese merchants confirm Fonepay NPR QR settlements via live trace IDs and bank SMS alerts while prototyping clean fintech layouts.",
    regionLabel: "Nepal (NPR / QR)",
    officialVerificationChannel: "Fonepay Merchant Portal or Bank Mobile App",
    referenceFieldLabel: "Fonepay Trace ID",
    scamRedFlagNote:
      "Verify live credit inside Fonepay Merchant App audio/settlement logs before handing over high-value retail items.",
    siblingSlugs: ["upi", "phonepay"],
  },
  paypal: {
    name: "PayPal Receipt Verification & Safety Guide",
    seoTitle: "PayPal Payment Verification & Fraud Awareness Guide | ReviewCraft",
    metaDescription:
      "Confirm authentic PayPal transactions directly inside your Resolution Center / Activity feed and spot spoofed email or screenshot invoices.",
    h1: "PayPal Payment Verification & Safety Guide",
    heroDescription:
      "Learn how buyers and merchants confirm genuine PayPal settlements in their official account Activity feed while testing e-commerce UI templates safely.",
    regionLabel: "Global (Multi-Currency)",
    officialVerificationChannel: "PayPal.com Official Activity Feed",
    referenceFieldLabel: "17-character PayPal Transaction ID",
    scamRedFlagNote:
      "Official PayPal holds show visibly inside paypal.com - ignore claims of funds held pending gift card or shipping fee prepayments.",
    siblingSlugs: ["stripe", "venmo"],
  },
  zelle: {
    name: "Zelle Transfer Verification & Bank Safety Guide",
    seoTitle: "Zelle Transfer Verification & US Bank Safety Guide | ReviewCraft",
    metaDescription:
      "Understand how Zelle instant US bank settlements confirm inside banking apps, detect phishing texts, and prototype clean fintech interfaces.",
    h1: "Zelle Transfer Verification & US Bank Safety Guide",
    heroDescription:
      "Confirm legitimate Zelle bank transfers directly inside your banking app and understand common US marketplace impersonation red flags.",
    regionLabel: "United States Banking Network",
    officialVerificationChannel: "Your Issuing US Bank App Transfer Activity",
    referenceFieldLabel: "Bank Confirmation Reference",
    scamRedFlagNote:
      "Zelle transfers do not require upgrading to a 'business account' by paying back a stranger.",
    siblingSlugs: ["venmo", "cashapp"],
  },
  payid: {
    name: "PayID Australia Verification & Scam Awareness",
    seoTitle: "PayID Australia Verification & Scam Prevention Guide | ReviewCraft",
    metaDescription:
      "Learn how Australian New Payments Platform (NPP) PayID transfers verify inside real banking apps and how to avoid common marketplace PayID scams.",
    h1: "PayID Australia Verification & Scam Prevention Guide",
    heroDescription:
      "Understand how real Australian PayID NPP transfers settle inside bank apps, spot 'business upgrade' scam scripts, and design  warnings safely.",
    regionLabel: "Australia (NPP / AUD)",
    officialVerificationChannel: "Australian Online Banking / NPP Transaction History",
    referenceFieldLabel: "NPP Reference & Cleared AUD Balance",
    scamRedFlagNote:
      "Australian buyers never need to pay a 'PayID business upgrade fee' - check your real bank balance directly.",
    siblingSlugs: ["osko", "bpay"],
  },
  afterpay: {
    name: "Afterpay Instalment Checkout UI & Verification Guide",
    seoTitle: "Afterpay Checkout UI & Buyer Safety Guide | ReviewCraft",
    metaDescription:
      "Prototype Afterpay 4-instalment AUD checkout states for Australian e-commerce themes and learn how official merchant order verification works.",
    h1: "Afterpay Checkout UI & Merchant Verification Guide",
    heroDescription:
      "Design clean BNPL instalment confirmation states for Shopify/WooCommerce stores and review authentic order verification practices.",
    regionLabel: "Australia / Global BNPL",
    officialVerificationChannel: "Afterpay Merchant Portal Order Capture Log",
    referenceFieldLabel: "Afterpay Order Token",
    scamRedFlagNote:
      "Always verify captured status inside the official merchant backend prior to dispatching orders.",
    siblingSlugs: ["zip", "payid"],
  },
  zip: {
    name: "Zip Pay UI & Australian Checkout Verification Guide",
    seoTitle: "Zip Pay Checkout UI & Safety Guide | ReviewCraft",
    metaDescription:
      "Explore Zip Pay AUD checkout confirmation states for retail UX wireframes and review official merchant settlement checks.",
    h1: "Zip Pay Checkout UI & Verification Guide",
    heroDescription:
      "Test Zip Pay / Zip Money Australian BNPL confirmation components in design mockups while reinforcing live merchant verification standards.",
    regionLabel: "Australia (BNPL)",
    officialVerificationChannel: "Zip Merchant Dashboard",
    referenceFieldLabel: "Zip Order Reference",
    scamRedFlagNote:
      "Confirm finalized merchant authorization before dispatching physical stock.",
    siblingSlugs: ["afterpay", "payid"],
  },
  osko: {
    name: "Osko by BPAY Verification & Scam Prevention",
    seoTitle: "Osko Payment Verification & Australian Banking Safety | ReviewCraft",
    metaDescription:
      "Confirm faster Australian Osko by BPAY bank settlements inside your banking app and recognize common Marketplace transfer screenshot red flags.",
    h1: "Osko Payment Verification & Scam Awareness",
    heroDescription:
      "Understand Osko faster bank settlements across Australia, distinguish pending holds from cleared funds, and test clear UX warning states.",
    regionLabel: "Australia (BPAY Osko)",
    officialVerificationChannel: "Australian Banking App Live Statement",
    referenceFieldLabel: "Osko Reference ID",
    scamRedFlagNote:
      "Even fast Osko transfers appear directly inside your own bank account once cleared - never rely on cropped phone captures.",
    siblingSlugs: ["payid", "bpay"],
  },
  bpay: {
    name: "BPAY Payment Interface & Biller Code Guide",
    seoTitle: "BPAY Payment Interface & Safety Guide | ReviewCraft",
    metaDescription:
      "Design clear Australian BPAY bill payment confirmation screens showing Biller Codes and CRNs, plus verify legitimate utility bill settlements.",
    h1: "BPAY Payment Interface & Safety Guide",
    heroDescription:
      "Prototype Australian BPAY Biller Code and Customer Reference Number (CRN) layouts while learning safe bill-verification practices.",
    regionLabel: "Australia (BPAY)",
    officialVerificationChannel: "Official Bank Receipt & Utility Statement",
    referenceFieldLabel: "BPAY Biller Code & CRN",
    scamRedFlagNote:
      "Double-check Biller Codes directly against the official utility paper or portal invoice before initiating bank payments.",
    siblingSlugs: ["osko", "payid"],
  },
  beem: {
    name: "Beem Australia P2P Transfer Safety Guide",
    seoTitle: "Beem Payment Safety & Australian P2P Guide | ReviewCraft",
    metaDescription:
      "Learn how Australian Beem @handle transfers confirm in-app and inspect clean mobile P2P confirmation typography for fintech UX demos.",
    h1: "Beem Payment Safety & Interface Guide",
    heroDescription:
      "Review Beem Australian P2P @handle settlement confirmations and consumer fraud-prevention tips alongside  sandbox states.",
    regionLabel: "Australia (P2P)",
    officialVerificationChannel: "Beem App Activity Feed",
    referenceFieldLabel: "Beem Transfer Reference",
    scamRedFlagNote:
      "Verify incoming balance inside your authenticated Beem app directly.",
    siblingSlugs: ["payid", "osko"],
  },
  alipay: {
    name: "Alipay Cross-Border UI & Traveller Verification Guide",
    seoTitle: "Alipay Cross-Border UI & Verification Guide | ReviewCraft",
    metaDescription:
      "Study Alipay international confirmation layout structure for travel hospitality UX design and learn genuine merchant QR settlement checks.",
    h1: "Alipay Payment UI & Traveller Verification Guide",
    heroDescription:
      "Explore Alipay international payment screen layout patterns for global hospitality UX demos and QR verification awareness.",
    regionLabel: "China / Global Traveller UX",
    officialVerificationChannel: "Alipay+ Merchant Dashboard / Bill History",
    referenceFieldLabel: "Alipay Trade Number",
    scamRedFlagNote:
      "Hospitality merchants should match Alipay Trade Numbers directly inside official POS/merchant logs.",
    siblingSlugs: ["wechatpay", "unionpay"],
  },
  wechatpay: {
    name: "WeChat Pay Interface & Merchant QR Safety Guide",
    seoTitle: "WeChat Pay UI Pattern & Verification Guide | ReviewCraft",
    metaDescription:
      "Inspect WeChat Pay green checkout screen hierarchy for international travel apps and review best practices for QR merchant confirmation.",
    h1: "WeChat Pay UI & Merchant Verification Guide",
    heroDescription:
      "Study WeChat Pay mobile payment confirmation components for cross-border retail prototypes and safe POS reconciliation workflows.",
    regionLabel: "China / Cross-Border UX",
    officialVerificationChannel: "WeChat Pay Merchant Assistant",
    referenceFieldLabel: "WeChat Transaction Order ID",
    scamRedFlagNote:
      "Verify merchant audio notifications or POS terminal settlement before completing retail checkout.",
    siblingSlugs: ["alipay", "unionpay"],
  },
  unionpay: {
    name: "UnionPay QuickPass Interface & Card Safety Guide",
    seoTitle: "UnionPay QuickPass UI & Verification Guide | ReviewCraft",
    metaDescription:
      "Prototype UnionPay international card confirmation screens for travel booking UX and learn POS settlement verification checks.",
    h1: "UnionPay QuickPass UI & Verification Guide",
    heroDescription:
      "Review UnionPay international card confirmation patterns and POS approval verification guidelines for hospitality product teams.",
    regionLabel: "Global Travel / Card Rail",
    officialVerificationChannel: "Acquiring POS Terminal Receipt & Bank Settlement",
    referenceFieldLabel: "UnionPay Trace / Auth Code",
    scamRedFlagNote:
      "Match card authorization codes directly against your acquiring terminal settlement report.",
    siblingSlugs: ["alipay", "wechatpay"],
  },
  interac: {
    name: "Interac e-Transfer Verification & Canadian Safety Guide",
    seoTitle: "Interac e-Transfer Verification & Fraud Prevention | ReviewCraft",
    metaDescription:
      "Verify genuine Canadian Interac e-Transfer deposits via bank auto-deposit emails safely and recognize spoofed banking phishing links.",
    h1: "Interac e-Transfer Verification & Safety Guide",
    heroDescription:
      "Learn how Canadians safely verify Interac e-Transfer deposits using Autodeposit and official banking apps rather than clicking external SMS links.",
    regionLabel: "Canada (CAD)",
    officialVerificationChannel: "Canadian Online Banking Activity Feed",
    referenceFieldLabel: "Interac Reference Number",
    scamRedFlagNote:
      "Use Interac Autodeposit when selling online and confirm funds arrive inside your bank portal directly.",
    siblingSlugs: ["paypal", "stripe"],
  },
  wero: {
    name: "Wero European Instant Transfer Safety Guide",
    seoTitle: "Wero Payment Verification & EU Instant Pay Guide | ReviewCraft",
    metaDescription:
      "Understand European Wero instant account-to-account transfer confirmations and prototype compliant EUR banking UI states cleanly.",
    h1: "Wero Instant Payment Verification & UI Guide",
    heroDescription:
      "Explore European Wero SEPA instant transfer layout geometry and consumer safety guidelines for multi-market fintech UX.",
    regionLabel: "European Union (EUR)",
    officialVerificationChannel: "Participating European Bank App",
    referenceFieldLabel: "SEPA Instant / Wero Reference",
    scamRedFlagNote:
      "Confirm cleared EUR settlement inside your bank app prior to shipping goods.",
    siblingSlugs: ["ideal", "bancontact"],
  },
  ideal: {
    name: "iDEAL Dutch Checkout Verification & UI Guide",
    seoTitle: "iDEAL Netherlands Payment Verification Guide | ReviewCraft",
    metaDescription:
      "Examine Dutch iDEAL bank-redirect checkout confirmation states for European storefronts and safe merchant reconciliation steps.",
    h1: "iDEAL Payment Verification & Checkout UI Guide",
    heroDescription:
      "Design crisp Dutch iDEAL bank confirmation prototypes and review best practices for verifying SEPA e-commerce webhooks.",
    regionLabel: "Netherlands (EUR)",
    officialVerificationChannel: "PSP Merchant Portal & Bank Statement",
    referenceFieldLabel: "iDEAL Transaction Reference",
    scamRedFlagNote:
      "Confirm PSP webhook settlement status rather than accepting shopper screenshots.",
    siblingSlugs: ["wero", "bancontact"],
  },
  bancontact: {
    name: "Bancontact Payconiq Belgium Safety & UI Guide",
    seoTitle: "Bancontact Payment Verification & Belgian UI Guide | ReviewCraft",
    metaDescription:
      "Explore Belgian Bancontact / Payconiq confirmation interface tokens and learn how merchants verify QR settlements securely.",
    h1: "Bancontact Payment Verification & UI Guide",
    heroDescription:
      "Prototype Belgian Bancontact QR confirmation states and review merchant verification practices for European retail teams.",
    regionLabel: "Belgium (EUR)",
    officialVerificationChannel: "Payconiq by Bancontact Merchant App",
    referenceFieldLabel: "Bancontact Transaction ID",
    scamRedFlagNote:
      "Confirm instant approval directly inside your Bancontact merchant terminal.",
    siblingSlugs: ["ideal", "wero"],
  },
  bizum: {
    name: "Bizum Spain P2P Verification & Safety Guide",
    seoTitle: "Bizum Spain Payment Verification & Safety Guide | ReviewCraft",
    metaDescription:
      "Learn how Spanish Bizum mobile transfers verify inside bank apps, spot request-vs-send tricks, and design clean EUR mobile receipts.",
    h1: "Bizum Payment Verification & Safety Guide",
    heroDescription:
      "Understand Spanish Bizum transfer notifications, distinguish incoming credits from payment requests, and test clear UX layouts.",
    regionLabel: "Spain (EUR)",
    officialVerificationChannel: "Spanish Bank Mobile App Bizum History",
    referenceFieldLabel: "Bizum Operation Code",
    scamRedFlagNote:
      "Always read Bizum prompts carefully - scammers frequently send a money REQUEST disguised as a payment notice.",
    siblingSlugs: ["satispay", "wero"],
  },
  satispay: {
    name: "Satispay Italy Merchant UI & Verification Guide",
    seoTitle: "Satispay Payment Verification & Italian UI Guide | ReviewCraft",
    metaDescription:
      "Review Italian Satispay confirmation UX layout and merchant verification checks for European retail prototyping.",
    h1: "Satispay Payment Verification & UI Guide",
    heroDescription:
      "Explore Satispay EUR confirmation layout proportions and safe merchant verification routines for Italian commerce apps.",
    regionLabel: "Italy (EUR)",
    officialVerificationChannel: "Satispay Business Dashboard",
    referenceFieldLabel: "Satispay Transaction Code",
    scamRedFlagNote:
      "Check incoming credit inside Satispay Business before concluding in-person handoffs.",
    siblingSlugs: ["bizum", "wero"],
  },
  blik: {
    name: "BLIK Poland 6-Digit Code Safety & Verification Guide",
    seoTitle: "BLIK Poland Payment Verification & Anti-Scam Guide | ReviewCraft",
    metaDescription:
      "Learn critical Polish BLIK security rules - never share 6-digit codes via chat - plus verify real bank confirmations and prototype clean UX states.",
    h1: "BLIK Payment Verification & Safety Guide",
    heroDescription:
      "Understand Polish BLIK authorization safety, spot chat-impersonation scams, and preview PLN payment UI states cleanly.",
    regionLabel: "Poland (PLN)",
    officialVerificationChannel: "Polish Bank Mobile App Authorization History",
    referenceFieldLabel: "BLIK Reference ID",
    scamRedFlagNote:
      "Never type a friend's requested 6-digit BLIK code before verifying them over a live voice call.",
    siblingSlugs: ["wero", "paypal"],
  },
  mbway: {
    name: "MB WAY Portugal Instant Transfer Safety Guide",
    seoTitle: "MB WAY Payment Verification & Portugal Safety Guide | ReviewCraft",
    metaDescription:
      "Verify genuine Portuguese MB WAY transfers inside your banking app and recognize common marketplace request scams.",
    h1: "MB WAY Payment Verification & Safety Guide",
    heroDescription:
      "Learn how Portuguese MB WAY users distinguish incoming settlements from fraudulent payment authorization prompts.",
    regionLabel: "Portugal (EUR)",
    officialVerificationChannel: "Multibanco / Issuing Bank App",
    referenceFieldLabel: "MB WAY Operation Ref",
    scamRedFlagNote:
      "Entering your PIN to 'accept a buyer payment' compromises your card - genuine credits never require PIN entry.",
    siblingSlugs: ["bizum", "wero"],
  },
  twint: {
    name: "TWINT Switzerland QR Payment Verification Guide",
    seoTitle: "TWINT Switzerland Payment Verification Guide | ReviewCraft",
    metaDescription:
      "Confirm Swiss CHF TWINT merchant and P2P settlements securely in-app while exploring Swiss fintech UI layout conventions.",
    h1: "TWINT Payment Verification & UI Guide",
    heroDescription:
      "Study Swiss TWINT CHF confirmation screens and review official merchant QR reconciliation practices.",
    regionLabel: "Switzerland (CHF)",
    officialVerificationChannel: "TWINT Merchant Portal / Swiss Bank App",
    referenceFieldLabel: "TWINT Order Reference",
    scamRedFlagNote:
      "Match transaction numbers directly inside your TWINT app notification log.",
    siblingSlugs: ["wero", "satispay"],
  },
  swish: {
    name: "Swish Sweden Payment Verification & UI Guide",
    seoTitle: "Swish Sweden Payment Verification & Safety Guide | ReviewCraft",
    metaDescription:
      "Recognize authentic Swedish SEK Swish green confirmations vs edited images and prototype Nordic banking interfaces safely.",
    h1: "Swish Payment Verification & Safety Guide",
    heroDescription:
      "Learn how Swedish merchants confirm live SEK Swish payments and test clean confirmation typography safely.",
    regionLabel: "Sweden (SEK)",
    officialVerificationChannel: "Swish App History & Bank Account Ledger",
    referenceFieldLabel: "Swish Message / Bank Ref",
    scamRedFlagNote:
      "Always verify incoming SEK payments inside your own Swish app rather than looking at the buyer's phone screen.",
    siblingSlugs: ["vipps", "mobilepay"],
  },
  vipps: {
    name: "Vipps Norway Transfer Verification & Safety Guide",
    seoTitle: "Vipps Norway Payment Verification & UI Guide | ReviewCraft",
    metaDescription:
      "Confirm authentic Norwegian NOK Vipps payments cleanly in-app and study Nordic mobile wallet confirmation layouts.",
    h1: "Vipps Payment Verification & Safety Guide",
    heroDescription:
      "Review Norwegian Vipps NOK transfer verification workflows and  sandbox UI layouts.",
    regionLabel: "Norway (NOK)",
    officialVerificationChannel: "Vipps App History / Business Portal",
    referenceFieldLabel: "Vipps Order ID",
    scamRedFlagNote:
      "Ensure the incoming NOK transaction displays inside your own Vipps history.",
    siblingSlugs: ["swish", "mobilepay"],
  },
  mobilepay: {
    name: "MobilePay Nordic Payment Verification & UI Guide",
    seoTitle: "MobilePay Verification & Nordic Fintech Guide | ReviewCraft",
    metaDescription:
      "Confirm genuine Danish & Finnish EUR/DKK MobilePay transfers directly inside your app history while prototyping mobile wallet screens.",
    h1: "MobilePay Payment Verification & UI Guide",
    heroDescription:
      "Learn safe Nordic MobilePay verification practices and study swipe-confirmation layout patterns.",
    regionLabel: "Denmark & Finland (DKK / EUR)",
    officialVerificationChannel: "MobilePay App Transaction Log",
    referenceFieldLabel: "MobilePay Transfer Ref",
    scamRedFlagNote:
      "Wait for live confirmation inside your own MobilePay app before finalizing secondhand sales.",
    siblingSlugs: ["swish", "vipps"],
  },
  stcpay: {
    name: "stc pay Saudi Arabia Wallet Verification Guide",
    seoTitle: "stc pay Saudi Wallet Verification & UI Guide | ReviewCraft",
    metaDescription:
      "Understand Saudi SAR stc pay transfer confirmations, OTP protection rules, and fintech wallet UI layouts for GCC product teams.",
    h1: "stc pay Wallet Verification & Safety Guide",
    heroDescription:
      "Explore stc pay SAR digital wallet confirmation design and essential buyer protection habits in Saudi Arabia.",
    regionLabel: "Saudi Arabia (SAR)",
    officialVerificationChannel: "stc pay Official Wallet History",
    referenceFieldLabel: "stc pay Transaction Reference",
    scamRedFlagNote:
      "Never share stc pay OTP passcodes with callers claiming to reverse erroneous transfers.",
    siblingSlugs: ["knet", "applepay"],
  },
  knet: {
    name: "KNET Kuwait Bank Transfer Verification Guide",
    seoTitle: "KNET Kuwait Payment Verification & Fraud Prevention | ReviewCraft",
    metaDescription:
      "Check authentic KWD KNET payment gateway receipts via official reference IDs and spot spoofed Kuwaiti payment links safely.",
    h1: "KNET Payment Verification & Safety Guide",
    heroDescription:
      "Learn how merchants and shoppers verify KWD KNET payment approvals and avoid spoofed checkout links.",
    regionLabel: "Kuwait (KWD)",
    officialVerificationChannel: "Bank SMS Alert & Merchant KNET Portal",
    referenceFieldLabel: "KNET Payment ID & Track ID",
    scamRedFlagNote:
      "Always confirm domain authenticity (`kpay.com.kw`) before entering Kuwaiti debit credentials.",
    siblingSlugs: ["stcpay", "applepay"],
  },
  payshap: {
    name: "PayShap South Africa Instant Pay Verification",
    seoTitle: "PayShap South Africa Verification & Safety Guide | ReviewCraft",
    metaDescription:
      "Verify South African ZAR PayShap ShapID instant bank credits inside your banking app cleanly and study fintech UX layouts.",
    h1: "PayShap Instant Payment Verification Guide",
    heroDescription:
      "Understand South African PayShap ShapID rapid transfers, confirm cleared ZAR credits in-app, and inspect fintech screen geometry.",
    regionLabel: "South Africa (ZAR)",
    officialVerificationChannel: "South African Bank App Ledger",
    referenceFieldLabel: "PayShap Reference ID",
    scamRedFlagNote:
      "Treat forwarded Proof of Payment PDFs or screenshots cautiously - rely only on cleared funds in your bank balance.",
    siblingSlugs: ["paypal", "stripe"],
  },
};

const PAYMENT_BRAND_LABELS: Record<PaymentPlatform, string> = {
  phonepay: "PhonePe",
  phonepe: "PhonePe UPI",
  paytm: "Paytm",
  upi: "BHIM UPI",
  googlepay: "Google Pay",
  gpay: "GPay India",
  bhim: "BHIM",
  googlewallet: "Google Wallet",
  applepay: "Apple Pay",
  cashapp: "Cash App",
  venmo: "Venmo",
  stripe: "Stripe",
  fonepay: "Fonepay",
  paypal: "PayPal",
  zelle: "Zelle",
  payid: "PayID",
  afterpay: "Afterpay",
  zip: "Zip Pay",
  osko: "Osko",
  bpay: "BPAY",
  beem: "Beem",
  alipay: "Alipay",
  wechatpay: "WeChat Pay",
  unionpay: "UnionPay",
  interac: "Interac e-Transfer",
  wero: "Wero",
  ideal: "iDEAL",
  bancontact: "Bancontact",
  bizum: "Bizum",
  satispay: "Satispay",
  blik: "BLIK",
  mbway: "MB WAY",
  twint: "TWINT",
  swish: "Swish",
  vipps: "Vipps",
  mobilepay: "MobilePay",
  stcpay: "stc pay",
  knet: "KNET",
  payshap: "PayShap",
};

function buildFinancialContent(platform: PaymentPlatform): SeoPlatformContent {
  const s = FINANCIAL_SEEDS[platform];
  const brandLabel = PAYMENT_BRAND_LABELS[platform];
  const [sib1, sib2] = s.siblingSlugs;
  const s1 = FINANCIAL_SEEDS[sib1];
  const s2 = FINANCIAL_SEEDS[sib2];

  return {
    name: s.name,
    slug: platform,
    kind: "financial-education",
    categoryLabel: "Payment Verification & Sandboxes",
    categoryRoute: "/payment",
    canonicalPath: `/payment/${platform}`,
    seoTitle: s.seoTitle,
    metaDescription: s.metaDescription,
    h1: s.h1,
    heroDescription: s.heroDescription,
    primaryTopic: `${s.regionLabel} Payment Education & Sandbox`,
    secondaryTopics: ["Transaction Verification", "Fraud Prevention", "Fintech UX Testing"],
    platformIntro: [
      `Modern digital wallets simplify peer-to-peer and merchant transfers across ${s.regionLabel}, yet reliance on static phone captures has created widespread confusion between real bank settlements and editable UI mockups.`,
      `This page provides an interactive client-side fintech sandbox alongside concrete verification checklists (${s.referenceFieldLabel} lookups, official ${s.officialVerificationChannel} checks, and scam red-flag awareness) built for product designers, QA testers, and consumer safety educators.`,
    ],
    howToSteps: [
      {
        name: "Inspect Layout Fields in Sandbox Mode",
        text: `Review how merchant names, ${s.referenceFieldLabel} codes, and status states render on mobile viewports.`,
      },
      {
        name: "Populate Sample  Data",
        text: "Use clearly fictional sender/recipient labels (never real financial account credentials) to test long names or decimal wrapping.",
      },
      {
        name: "Compare Against Official Verification Rules",
        text: `Review the verification table below showing what separates authentic ${s.officialVerificationChannel} records from unverified images.`,
      },
      {
        name: "Export With  Safeguards",
        text: "Download prototype screenshots cleanly for cybersecurity training slides or fintech design reviews.",
      },
    ],
    features: [
      `Client-side ${s.regionLabel} payment UI layout sandbox with zero backend storage`,
      "Real-time typography & long-merchant wrapping test controls",
      `Dedicated ${s.referenceFieldLabel} verification & scam-awareness checklist`,
      "Dark-frame mobile viewport container matching modern Android & iOS proportions",
    ],
    useCases: [
      {
        title: "Consumer Fraud-Awareness Training",
        description: `Teach retail staff and buyers why static images cannot replace checking ${s.officialVerificationChannel}.`,
      },
      {
        title: "Fintech Checkout & Receipt UX Audits",
        description:
          "Validate amount alignment, currency symbols, and reference-number truncation before shipping production checkout views.",
      },
      {
        title: "QA & Documentation Fixtures",
        description:
          "Capture standardized fictional confirmation examples for developer documentation without exposing live test accounts.",
      },
    ],
    examples: [
      {
        title: "Retail Staff Verification Drill",
        label: "Fictional Sample",
        context: "Anti-Scam Training",
        lines: [
          "Scenario: Customer shows a phone screen claiming paid status.",
          `Required Action: Open ${s.officialVerificationChannel} and verify ${s.referenceFieldLabel} before release.`,
        ],
        note: "Used in cashier onboarding workshops to eliminate visual-only approval.",
      },
      {
        title: "Long Merchant Name Overflow QA",
        label: "Fictional Sample",
        context: "Responsive Typography",
        lines: [
          "Merchant: Harbourside Cooperative Roastery & Bakery Pty Ltd",
          "Status: Checks multi-line wrapping cleanly inside 390px frame.",
        ],
        note: "Tests layout resilience without clipping amount totals.",
      },
      {
        title: "Reference Identifier Legibility Check",
        label: "Fictional Sample",
        context: "Fintech Accessibility",
        lines: [
          `Field: ${s.referenceFieldLabel}`,
          "Sample ID: SAMPLE-REF-0001",
        ],
        note: "Ensures tabular numbers remain effortless to cross-check.",
      },
    ],
    Section: {
      heading: `How to Verify Authentic ${brandLabel} Settlements Safely`,
      paragraphs: [
        s.scamRedFlagNote,
        `Legitimate ${s.regionLabel} transfers always leave an auditable record inside ${s.officialVerificationChannel} backed by a unique ${s.referenceFieldLabel}. Training teams to match that live reference number stops virtually all edited-screenshot fraud attempts.`,
      ],
      table: {
        caption: "Real Settlement Check vs Static Image Red Flags",
        headers: ["Check Dimension", "Authentic Settlement", "Suspicious Static Screenshot"],
        rows: [
          ["Source of Truth", s.officialVerificationChannel, "Forwarded image or unverified gallery photo"],
          ["Reference Audit", `${s.referenceFieldLabel} searchable in bank/portal`, "Generic, reused, or cropped reference ID"],
          ["Balance Update", "Available / cleared funds increase immediately", "Excuses claiming 'pending fee' or delayed unlock"],
        ],
      },
      guidanceTitle: "Mandatory Ethical & Legal Boundary",
      guidancePoints: [
        "Simulating payment screens to deceive buyers, merchants, landlords, or service providers is illegal.",
        "This sandbox exists strictly for consumer fraud education, fintech UX prototyping, and software QA.",
      ],
    },
    relatedPlatforms: [
      { name: s1.name, href: `/payment/${sib1}`, summary: `${s1.regionLabel} safety & layout guide` },
      { name: s2.name, href: `/payment/${sib2}`, summary: `${s2.regionLabel} verification walkthrough` },
      { name: "ReviewCraft Multi-Device Studio", href: "/studio", summary: "Inspect mobile proportions side-by-side" },
    ],
    relatedArticles: [
      {
        name: "How to Verify Digital Payments Safely",
        href: "/guides/how-to-verify-digital-payments-safely",
        summary: "Universal ledger, UTR, and webhook verification checklist.",
      },
      {
        name: "How to Verify Cash App & Venmo Payments",
        href: "/guides/how-to-verify-cash-app-payments",
        summary: "Preventing marketplace transfer spoofing and phishing traps.",
      },
    ],
    faqs: [
      {
        q: `How do I verify a real ${s.regionLabel} payment instead of trusting a screenshot?`,
        a: `Open ${s.officialVerificationChannel} directly on your own device and confirm the settled balance and ${s.referenceFieldLabel} match before releasing any item.`,
      },
      {
        q: "Does ReviewCraft connect to real banking APIs or store transaction numbers?",
        a: "No. Everything runs locally as an  browser UI prototype with fictional inputs and zero payment network integration.",
      },
      {
        q: "Who uses these payment UI sandboxes legitimately?",
        a: "Fintech UI/UX designers testing receipt legibility, merchant trainers teaching anti-fraud checks, and QA teams building synthetic documentation.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  };
}

export const PAYMENT_SEO_CONTENT: Record<PaymentPlatform, SeoPlatformContent> = Object.fromEntries(
  (Object.keys(FINANCIAL_SEEDS) as PaymentPlatform[]).map((k) => [k, buildFinancialContent(k)])
) as Record<PaymentPlatform, SeoPlatformContent>;

export const BILL_SEO_CONTENT: Record<BillPlatform, SeoPlatformContent> = {
  amazon: {
    name: "Sample E-Commerce Invoice Layout Guide",
    slug: "amazon",
    kind: "invoice",
    categoryLabel: "Sample Invoice Layouts",
    categoryRoute: "/bill-generator",
    canonicalPath: "/bill-generator/amazon",
    seoTitle: "Sample E-Commerce Invoice Layout Guide & PDF Tool | ReviewCraft",
    metaDescription:
      "Design clearly labeled sample e-commerce order invoice layouts with fictional merchant totals, tax calculations, and responsive A4/Letter PDF export for QA.",
    h1: "Sample E-Commerce Invoice Layout & UI Testing Tool",
    heroDescription:
      "Prototype structured retail order invoices with editable sample SKUs, tax calculations, and printable PDF layouts for software testing and education.",
    primaryTopic: "Retail Order Document Layout",
    secondaryTopics: ["Line-Item Alignment", "Tax Calculation QA", "Sample PDF Export"],
    platformIntro: [
      "E-commerce order summaries combine dense multi-column line items, shipping address blocks, subtotal/tax breakdowns, and printable PDF page breaks - making them notorious for alignment regressions across desktop and mobile viewports.",
      "ReviewCraft provides an interactive invoice layout sandbox using fictional merchant and buyer records so engineers, students, and designers can test receipt formatting cleanly.",
    ],
    howToSteps: [
      { name: "Enter Fictional Seller & Buyer Info", text: "Populate sample merchant names, fictional street addresses, and an  order identifier." },
      { name: "Add Itemized SKU Rows", text: "Test single or multi-item product names, quantities, unit prices, and tax percentage math." },
      { name: "Check Responsive Canvas Scale", text: "Verify table columns never clip or overlap on desktop and narrow mobile previews." },
      { name: "Export Sample Image or PDF", text: "Save crisp PDF or PNG sample documents for software QA or UI coursework." },
    ],
    features: [
      "Automatic subtotal, shipping, discount, and tax math validation",
      "Uniform desktop document scaling across mobile editor widths",
      "Editable SKU, specification tags, and multi-currency symbols",
      "Clean PDF, PNG, JPEG, and WebP local browser export",
    ],
    useCases: [
      { title: "ERP & Accounting PDF Template Testing", description: "Prototype itemized invoice column hierarchy before coding HTML-to-PDF backends." },
      { title: "Multi-Line Product Title QA", description: "Stress-test long SKU descriptions and shipping fees cleanly." },
    ],
    examples: [
      {
        title: "Sample Multi-SKU Order Sheet",
        label: "Fictional Sample",
        context: "Tax Calculation Check",
        lines: ["Order #SAMPLE-9042", "2 items · Subtotal $96.00 · 8% Sample Tax"],
        note: "Validates decimal rounding in right-aligned columns.",
      },
      {
        title: "Classroom Accounting Exercise",
        label: "Fictional Sample",
        context: " Bill",
        lines: ["Merchant: Northwind Sample Supply", "Payment: Fictional Card •••• 0000"],
        note: "Used in bookkeeping courses with zero real financial data.",
      },
      {
        title: "Zero-Shipping Promotion Layout",
        label: "Fictional Sample",
        context: "Discount Math",
        lines: ["Shipping: $0.00", "Promo Discount: -$10.00"],
        note: "Verifies negative line-item sign formatting.",
      },
    ],
    Section: {
      heading: "Designing Accessible, Print-Safe E-Commerce Invoices",
      paragraphs: [
        "Right-aligned tabular numerals, generous padding inside address boxes, and explicit currency codes prevent ambiguity when customers review digital or printed retail summaries.",
      ],
      guidanceTitle: "Important Invoice Compliance Boundary",
      guidancePoints: [
        "Never use simulated sample invoices for insurance claims, tax deductions, warranty fraud, or expense reimbursement.",
        "Always mark fictional billing sheets clearly as sample documents in design coursework or tests.",
      ],
    },
    relatedPlatforms: [
      { name: "Retail Invoice Layout & Testing Guide", href: "/bill-generator/walmart", summary: "Big-box itemized receipt table structure" },
      { name: "Custom Product Sample Bill", href: "/bill-generator/supplement", summary: "Health & batch-tracked product bill template" },
      { name: "Amazon Product Review UI Mockup", href: "/platform/amazon", summary: "Pair storefront review UX with order layout" },
    ],
    relatedArticles: [
      { name: "PNG vs JPEG vs WebP for UI Screenshots", href: "/guides/png-vs-jpeg-vs-webp-for-ui-screenshots", summary: "Keeping crisp hairline table borders during export." },
      { name: "How to Use Synthetic Data in Software Testing", href: "/guides/how-to-use-synthetic-data-in-software-testing", summary: "Generating deterministic order fixtures safely." },
    ],
    faqs: [
      { q: "Are these invoices real legal tax receipts?", a: "No. They are strictly fictional sample documents generated in your browser for UI prototyping, education, and software testing." },
      { q: "Can I export multi-item invoices as PDF?", a: "Yes - click Download PDF to save a crisp printable sample sheet locally." },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  walmart: {
    name: "Retail Invoice Layout & Testing Guide",
    slug: "walmart",
    kind: "invoice",
    categoryLabel: "Sample Invoice Layouts",
    categoryRoute: "/bill-generator",
    canonicalPath: "/bill-generator/walmart",
    seoTitle: "Retail Invoice Layout & Receipt Testing Guide | ReviewCraft",
    metaDescription:
      "Design sample retail order summary and POS-style receipt layouts for e-commerce UX demos, OCR parsing QA, and classroom software projects.",
    h1: "Retail Invoice Layout & Testing Guide",
    heroDescription:
      "Prototype itemized big-box retail order details with fictional SKUs, pickup/delivery status rows, and printable PDF exports for QA teams.",
    primaryTopic: "Omnichannel Retail Receipt UI",
    secondaryTopics: ["SKU Alignment", "Tax & Fulfillment Rows", "Printable Exports"],
    platformIntro: [
      "Omnichannel retail summaries often show fulfillment method (curbside vs. shipping), UPC/SKU references, tax lines, and barcode containers cleanly inside one compact receipt sheet.",
    ],
    howToSteps: [
      { name: "Select Sample Storefront Layout", text: "Customize fictional store name, order reference, and delivery address fields." },
      { name: "Edit Item Quantities & Prices", text: "Adjust product quantities and watch totals recalculate live." },
      { name: "Inspect Mobile & Desktop Scaling", text: "Confirm the 800px document frame scales neatly inside your browser viewport." },
      { name: "Export PNG or PDF Sample", text: "Download local files ready for UX specs or POS formatting demos." },
    ],
    features: [
      "Omnichannel retail table alignment with UPC/SKU specification fields",
      "Real-time tax and shipping calculation preview",
      "Responsive zoom controls inside BillPreview",
    ],
    useCases: [
      { title: "Retail Checkout Redesign Specs", description: "Compare classic vs. modern receipt density in Figma design reviews." },
      { title: "Front-End Table Regression QA", description: "Test multi-digit currency formatting cleanly across viewports." },
    ],
    examples: [
      {
        title: "Grocery & Household Fixture",
        label: "Fictional Sample",
        context: "Omnichannel Summary",
        lines: ["Order #SAMPLE-WM-402", "2 items · Subtotal $34.50"],
        note: "Tests multi-row retail alignment.",
      },
      {
        title: "Fulfillment Pickup Status",
        label: "Fictional Sample",
        context: "UI Status Tag",
        lines: ["Delivery Note: Sample Store Pickup Desk"],
        note: "Verifies header wrapping on compact widths.",
      },
      {
        title: "Tax Rate Stress Check",
        label: "Fictional Sample",
        context: "Rounding Precision",
        lines: ["Tax Rate: 8.25%"],
        note: "Tests two-decimal currency rounding cleanly.",
      },
    ],
    Section: {
      heading: "Structuring Clear Omnichannel Retail Summaries",
      paragraphs: [
        "Separating fulfillment status, itemized costs, and tender summaries into clearly delineated cards helps shoppers verify order accuracy rapidly without squinting at dense monospaced blocks.",
      ],
      guidanceTitle: " & Testing Scope",
      guidancePoints: [
        "Simulated receipts are exclusively for design mockups, coursework, and software testing - never real commercial claims.",
      ],
    },
    relatedPlatforms: [
      { name: "Sample E-Commerce Invoice Layout", href: "/bill-generator/amazon", summary: "Standard e-commerce order sheet mockup" },
      { name: "Walmart Product Review UI Mockup", href: "/platform/walmart", summary: "Storefront rating & feedback interface" },
      { name: "Custom Product Sample Bill", href: "/bill-generator/supplement", summary: "Health & SKU spec invoice template" },
    ],
    relatedArticles: [
      { name: "How to Use Synthetic Data in Software Testing", href: "/guides/how-to-use-synthetic-data-in-software-testing", summary: "Safe test fixtures for retail and billing apps." },
      { name: "PNG vs JPEG vs WebP for UI Screenshots", href: "/guides/png-vs-jpeg-vs-webp-for-ui-screenshots", summary: "Optimal formats for crisp receipt typography." },
    ],
    faqs: [
      { q: "Can I customize currency symbols and tax percentages?", a: "Yes. Set custom currency symbols, tax percentages, shipping costs, and flat discounts directly in the left panel." },
      { q: "Are these files safe to export in client-side demos?", a: "Yes - everything executes locally inside your browser without uploading data." },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  supplement: {
    name: "Sample Invoice UI & Document Layout Tool",
    slug: "supplement",
    kind: "invoice",
    categoryLabel: "Sample Invoice Layouts",
    categoryRoute: "/bill-generator",
    canonicalPath: "/bill-generator/supplement",
    seoTitle: "Sample Invoice UI & Document Layout Tool | ReviewCraft",
    metaDescription:
      "Create customizable sample product billing sheets with batch/SKU metadata, clean pricing summaries, and printable PDF downloads for UX demos.",
    h1: "Sample Invoice UI & Document Layout Tool",
    heroDescription:
      "Design customizable sample billing templates with SKU/specification attributes, tax calculations, and clean print-ready PDF exports.",
    primaryTopic: "Customizable Billing Document UI",
    secondaryTopics: ["SKU Specs", "Custom Branding Header", "Printable PDF"],
    platformIntro: [
      "Custom storefront invoices often need specialized item specification tags (size, batch ID, flavor, or SKU variant) paired with clean header branding.",
    ],
    howToSteps: [
      { name: "Customize Brand Name & Address", text: "Enter a fictional store title, address, and sample order number." },
      { name: "Define SKU Specifications", text: "Add product attributes cleanly under each itemized billing row." },
      { name: "Preview Zoomed Scale", text: "Inspect full document proportions in real time." },
      { name: "Export Sample PDF or Image", text: "Download locally for UX documentation or training slides." },
    ],
    features: [
      "Flexible custom header brand and optional sample logo upload",
      "Line-item specification subtitle field",
      "Automated totals, tax, and discount math",
    ],
    useCases: [
      { title: "D2C Subscription Billing Mockups", description: "Prototype recurring wellness or specialty box order sheets cleanly." },
      { title: "UI Typography & Table Hierarchy QA", description: "Verify padding between SKU specs and unit totals." },
    ],
    examples: [
      {
        title: "Subscription Refill Sample",
        label: "Fictional Sample",
        context: "SKU Variant Row",
        lines: ["Daily Electrolytes (Citrus · 30 Pack)", "Qty: 1 · $32.00"],
        note: "Checks variant subtitle clarity.",
      },
      {
        title: "Discount Bundle Demo",
        label: "Fictional Sample",
        context: "Bundle Pricing",
        lines: ["Discount Applied: -$8.00"],
        note: "Tests savings row highlighting.",
      },
      {
        title: "Tax-Inclusive Layout Check",
        label: "Fictional Sample",
        context: "Totals Math",
        lines: ["Sample Invoice #INV-2026-01"],
        note: "Confirms footer totals alignment.",
      },
    ],
    Section: {
      heading: "Presenting Clear SKU Attributes in Digital Invoices",
      paragraphs: [
        "Grouping variant attributes (pack size, color, SKU) on a muted secondary line beneath the primary item title lets buyers scan multi-item invoices rapidly without widening table columns.",
      ],
      guidanceTitle: "Responsible Use Notice",
      guidancePoints: [
        "All generated billing templates are sample mockups intended strictly for design prototyping, software testing, and education.",
      ],
    },
    relatedPlatforms: [
      { name: "Sample E-Commerce Invoice Layout", href: "/bill-generator/amazon", summary: "Marketplace itemized invoice structure" },
      { name: "Retail Invoice Layout & Testing Guide", href: "/bill-generator/walmart", summary: "Omnichannel store receipt demo" },
      { name: "Shopify Product Review UI", href: "/platform/shopify", summary: "Storefront social proof component design" },
    ],
    relatedArticles: [
      { name: "How to Use Synthetic Data in Software Testing", href: "/guides/how-to-use-synthetic-data-in-software-testing", summary: "Generating clean test fixtures for billing flows." },
    ],
    faqs: [
      { q: "Can I upload a sample brand logo to the custom bill layout?", a: "Yes. You can upload an image or edit the store brand title cleanly in the form." },
      { q: "Is this intended for real regulatory or merchant invoicing?", a: "No - use your accounting platform for real invoices. This page is strictly for sample UI layout design and QA." },
    ],
    lastReviewed: LAST_REVIEWED,
  },
};
