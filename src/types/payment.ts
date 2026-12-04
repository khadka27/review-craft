export type PaymentPlatform =
  | "paytm"
  | "stripe"
  | "googlepay"
  | "upi"
  | "phonepay"
  | "googlewallet"
  | "applepay"
  | "venmo"
  | "fonepay"
  | "cashapp"
  | "bhim"
  | "phonepe"
  | "gpay"
  // New global platforms
  | "paypal"
  | "zelle"
  | "interac"
  | "wero"
  | "ideal"
  | "bancontact"
  | "bizum"
  | "satispay"
  | "blik"
  | "mbway"
  | "twint"
  | "swish"
  | "vipps"
  | "mobilepay"
  | "stcpay"
  | "knet"
  | "payshap"
  // Australia (AU) payment rails & BNPL
  | "payid"
  | "afterpay"
  | "zip"
  | "osko"
  | "bpay"
  | "beem"
  // China / Traveller & cross-border payment rails
  | "alipay"
  | "wechatpay"
  | "unionpay";

export interface TransactionData {
  id: string;
  platform: PaymentPlatform;
  amount: string;
  currency: string;
  senderName: string;
  receiverName: string;
  timestamp: string;
  transactionId: string;
  status: "success" | "pending" | "failed";
  note?: string;
  referenceId?: string;
  receiverId?: string;
  senderMasked?: string;
  utr?: string;
}

export interface PaymentPageTheme {
  pageGradient: string;
  heroGradient: string;
  heroDescriptionColor: string;
}
