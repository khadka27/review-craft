"use client";

import { TransactionData } from "@/types/payment";
import {
  User,
  Receipt,
  Calendar,
  Hash,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  RefreshCw,
  Search,
  ChevronDown,
  Check,
} from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";
import { getPlatformIcon } from "@/components/SocialMediaIcons";
import { PaymentPlatform } from "@/types/payment";

interface PaymentFormProps {
  paymentData: TransactionData;
  onUpdate: (data: Partial<TransactionData>) => void;
  showPlatformSelector?: boolean;
}

const INPUT_CLASS =
  "w-full min-h-[48px] md:min-h-0 px-3.5 py-3 md:py-2.5 rounded-[10px] bg-[#0B0F14] border border-slate-800 text-slate-50 text-sm outline-none transition-all duration-150 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15";

const LABEL_CLASS =
  "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-slate-300 mb-2";

const DIVIDER_STYLE: React.CSSProperties = {
  borderTop: "1px solid #1E293B",
  margin: "0",
};

function InputField({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  type = "text",
  rightSlot,
}: {
  id: string;
  label: string;
  icon?: React.ElementType;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {Icon && <Icon size={12} className="text-blue-600" />}
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${INPUT_CLASS} ${rightSlot ? "pr-[42px]" : ""}`}
        />
        {rightSlot && (
          <div
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}

const PAYMENT_PLATFORM_OPTIONS: { value: PaymentPlatform; label: string; region: string }[] = [
  { value: "payid", label: "PayID", region: "Australia" },
  { value: "afterpay", label: "Afterpay", region: "Australia" },
  { value: "zip", label: "Zip Pay", region: "Australia" },
  { value: "osko", label: "Osko by BPAY", region: "Australia" },
  { value: "bpay", label: "BPAY", region: "Australia" },
  { value: "beem", label: "Beem", region: "Australia" },
  { value: "alipay", label: "Alipay 支付宝", region: "China & Travel" },
  { value: "wechatpay", label: "WeChat Pay 微信支付", region: "China & Travel" },
  { value: "unionpay", label: "UnionPay 银联", region: "China & Travel" },
  { value: "paypal", label: "PayPal", region: "Global" },
  { value: "applepay", label: "Apple Pay", region: "Global" },
  { value: "googlepay", label: "Google Pay", region: "Global" },
  { value: "stripe", label: "Stripe", region: "Global" },
  { value: "venmo", label: "Venmo", region: "USA" },
  { value: "cashapp", label: "Cash App", region: "USA" },
  { value: "zelle", label: "Zelle", region: "USA" },
  { value: "interac", label: "Interac e-Transfer", region: "Canada" },
  { value: "phonepe", label: "PhonePe", region: "India" },
  { value: "paytm", label: "Paytm", region: "India" },
  { value: "upi", label: "BHIM UPI", region: "India" },
  { value: "fonepay", label: "Fonepay", region: "Nepal" },
];

export const PaymentForm = ({ paymentData, onUpdate, showPlatformSelector }: PaymentFormProps) => {
  const [platformOpen, setPlatformOpen] = useState(false);
  const [platformQuery, setPlatformQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredPlatforms = useMemo(() => {
    const q = platformQuery.trim().toLowerCase();
    if (!q) return PAYMENT_PLATFORM_OPTIONS;
    return PAYMENT_PLATFORM_OPTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q),
    );
  }, [platformQuery]);

  useEffect(() => {
    if (!platformOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPlatformOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [platformOpen]);

  const generateTxnId = () => {
    onUpdate({
      transactionId:
        "TXN" + Math.random().toString(36).substring(2, 10).toUpperCase(),
    });
  };

  const statusOptions: {
    id: TransactionData["status"];
    label: string;
    icon: React.ElementType;
    activeStyle: React.CSSProperties;
  }[] = [
      {
        id: "success",
        label: "Success",
        icon: CheckCircle2,
        activeStyle: {
          background: "rgba(52,211,153,0.12)",
          border: "1px solid rgba(52,211,153,0.4)",
          color: "#34d399",
          boxShadow: "0 0 0 2px rgba(52,211,153,0.15)",
        },
      },
      {
        id: "pending",
        label: "Pending",
        icon: Clock,
        activeStyle: {
          background: "rgba(251,191,36,0.12)",
          border: "1px solid rgba(251,191,36,0.4)",
          color: "#fbbf24",
          boxShadow: "0 0 0 2px rgba(251,191,36,0.15)",
        },
      },
      {
        id: "failed",
        label: "Failed",
        icon: AlertCircle,
        activeStyle: {
          background: "rgba(248,113,113,0.12)",
          border: "1px solid rgba(248,113,113,0.4)",
          color: "#f87171",
          boxShadow: "0 0 0 2px rgba(248,113,113,0.15)",
        },
      },
    ];

  const inactiveStatusStyle: React.CSSProperties = {
    background: "#0B0F14",
    border: "1px solid #1E293B",
    color: "#94A3B8",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      {showPlatformSelector && (
        <div className="relative" ref={dropdownRef}>
          <label className={LABEL_CLASS}>Payment Platform</label>
          <button
            type="button"
            onClick={() => {
              setPlatformOpen((p) => !p);
              setPlatformQuery("");
            }}
            className={`${INPUT_CLASS} flex items-center justify-between cursor-pointer`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              {getPlatformIcon(paymentData.platform, 18)}
              <span className="truncate font-semibold">
                {PAYMENT_PLATFORM_OPTIONS.find((p) => p.value === paymentData.platform)?.label ||
                  paymentData.platform}
              </span>
            </span>
            <ChevronDown size={15} className={`text-slate-400 transition-transform ${platformOpen ? "rotate-180" : ""}`} />
          </button>
          {platformOpen && (
            <div className="absolute z-40 left-0 right-0 mt-1.5 rounded-xl bg-[#0B0F14] border border-slate-700 shadow-2xl overflow-hidden">
              <div className="p-2 border-b border-slate-800">
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={platformQuery}
                    onChange={(e) => setPlatformQuery(e.target.value)}
                    placeholder="Search PayID, Afterpay, Alipay..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#111827] border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <ul className="max-h-56 overflow-y-auto py-1">
                {filteredPlatforms.map((opt) => {
                  const selected = paymentData.platform === opt.value;
                  return (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdate({ platform: opt.value });
                          setPlatformOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left cursor-pointer ${selected ? "bg-blue-600/20 text-blue-300 font-bold" : "text-slate-200 hover:bg-slate-800/70"
                          }`}
                      >
                        <span className="flex items-center gap-2">
                          {getPlatformIcon(opt.value, 16)}
                          <span>{opt.label}</span>
                          <span className="text-[10px] text-slate-500">({opt.region})</span>
                        </span>
                        {selected && <Check size={13} className="text-blue-400" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* ── Status ── */}
      <div>
        <div className={LABEL_CLASS}>
          <CheckCircle2 size={12} className="text-blue-600" />
          Transaction Status
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
          {statusOptions.map((s) => {
            const isActive = paymentData.status === s.id;
            return (
              <button
                key={s.id}
                type="button"
                className="min-h-[48px] md:min-h-0"
                onClick={() => onUpdate({ status: s.id })}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  padding: "9px 12px",
                  borderRadius: "10px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.18s",
                  ...(isActive ? s.activeStyle : inactiveStatusStyle),
                }}
              >
                <s.icon size={14} />
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={DIVIDER_STYLE} />

      {/* ── Amount & Currency ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InputField
          id="payment-amount"
          label="Amount"
          icon={Receipt}
          value={paymentData.amount}
          onChange={(v) => onUpdate({ amount: v })}
          placeholder="500.00"
        />
        <div>
          <label htmlFor="payment-currency" className={LABEL_CLASS}>Currency</label>
          <select
            id="payment-currency"
            aria-label="Select Currency"
            value={paymentData.currency}
            onChange={(e) => onUpdate({ currency: e.target.value })}
            className={`${INPUT_CLASS} cursor-pointer`}
          >
            <option value="INR" style={{ background: "#111827" }}>INR (₹) - Indian Rupee</option>
            <option value="USD" style={{ background: "#111827" }}>USD ($) - US Dollar</option>
            <option value="EUR" style={{ background: "#111827" }}>EUR (€) - Euro</option>
            <option value="GBP" style={{ background: "#111827" }}>GBP (£) - British Pound</option>
            <option value="CAD" style={{ background: "#111827" }}>CAD (C$) - Canadian Dollar</option>
            <option value="AUD" style={{ background: "#111827" }}>AUD (A$) - Australian Dollar</option>
            <option value="CNY" style={{ background: "#111827" }}>CNY (¥) - Chinese Yuan (RMB)</option>
            <option value="CHF" style={{ background: "#111827" }}>CHF (Fr) - Swiss Franc</option>
            <option value="SEK" style={{ background: "#111827" }}>SEK (kr) - Swedish Krona</option>
            <option value="NOK" style={{ background: "#111827" }}>NOK (kr) - Norwegian Krone</option>
            <option value="DKK" style={{ background: "#111827" }}>DKK (kr.) - Danish Krone</option>
            <option value="PLN" style={{ background: "#111827" }}>PLN (zł) - Polish Złoty</option>
            <option value="SAR" style={{ background: "#111827" }}>SAR (﷼) - Saudi Riyal</option>
            <option value="KWD" style={{ background: "#111827" }}>KWD (KD) - Kuwaiti Dinar</option>
            <option value="ZAR" style={{ background: "#111827" }}>ZAR (R) - South African Rand</option>
            <option value="NPR" style={{ background: "#111827" }}>NPR (Rs.) - Nepalese Rupee</option>
          </select>
        </div>
      </div>

      <div style={DIVIDER_STYLE} />

      {/* ── Sender & Receiver ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InputField
          id="payment-sender"
          label="Sender Name"
          icon={User}
          value={paymentData.senderName}
          onChange={(v) => onUpdate({ senderName: v })}
          placeholder="John Doe"
        />
        <InputField
          id="payment-receiver"
          label="Receiver Name"
          icon={User}
          value={paymentData.receiverName}
          onChange={(v) => onUpdate({ receiverName: v })}
          placeholder="Jane Smith"
        />
      </div>

      <div style={DIVIDER_STYLE} />

      {/* ── Transaction ID & Date ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InputField
          id="payment-txn-id"
          label="Transaction ID"
          icon={Hash}
          value={paymentData.transactionId}
          onChange={(v) => onUpdate({ transactionId: v })}
          placeholder="TXN123456"
          rightSlot={
            <button
              type="button"
              onClick={generateTxnId}
              title="Generate random ID"
              aria-label="Generate random transaction ID"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#475569",
                padding: "2px",
                display: "flex",
                alignItems: "center",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#2563EB")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
            >
              <RefreshCw size={13} />
            </button>
          }
        />
        <InputField
          id="payment-timestamp"
          label="Date & Time"
          icon={Calendar}
          value={paymentData.timestamp}
          onChange={(v) => onUpdate({ timestamp: v })}
          placeholder="03 Jun 2026, 03:15 PM"
        />
      </div>

      <div style={DIVIDER_STYLE} />

      {/* ── Note ── */}
      <div>
        <div className={LABEL_CLASS}>
          <FileText size={12} className="text-blue-600" />
          Payment Note
        </div>
        <textarea
          id="payment-note"
          value={paymentData.note}
          onChange={(e) => onUpdate({ note: e.target.value })}
          placeholder="What's this payment for?"
          rows={3}
          className={INPUT_CLASS}
          style={{
            resize: "none",
            lineHeight: "1.5",
          }}
        />
      </div>

      {/* tip */}
      <p style={{ fontSize: "11px", color: "#334155", textAlign: "center" }}>
        ✦ All changes reflect instantly in the preview
      </p>
    </div>
  );
};
