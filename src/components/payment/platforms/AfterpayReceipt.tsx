import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const AfterpayReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";

  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "AUD" : data.currency, "A$");
  const totalNum = parseFloat((data.amount || "0").replace(/[^0-9.-]/g, "")) || 0;
  const formattedTotal = formatMoneyAmount(data.amount, "en-AU");
  const instalment = (totalNum / 4).toLocaleString("en-AU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const instalments = [
    { label: "Today", state: isSuccess ? "Paid" : isFailed ? "Failed" : "Pending", done: isSuccess },
    { label: "In 2 wks", state: "Scheduled", done: false },
    { label: "In 4 wks", state: "Scheduled", done: false },
    { label: "In 6 wks", state: "Scheduled", done: false },
  ];

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f7faf9",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#000000",
      }}
    >
      {/* Signature Afterpay Mint & Charcoal Header */}
      <div
        style={{
          background: "#b2fce4",
          padding: "32px 16px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #8ef4d3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect width="24" height="24" rx="6" fill="#000000" />
            <path d="M16.5 8.2L13.2 6.3a1.5 1.5 0 00-2.2 1.3v.8l-1.5-.9a1.5 1.5 0 00-2.2 1.3v6.4a1.5 1.5 0 002.2 1.3l3.3-1.9v.8a1.5 1.5 0 002.2 1.3l3.3-1.9a1.5 1.5 0 000-2.6l-1.8-1V8.2z" fill="#b2fce4" />
          </svg>
          <span style={{ fontWeight: 900, fontSize: 18, letterSpacing: -0.5, color: "#000000" }}>
            afterpay
          </span>
        </div>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            padding: "4px 9px",
            borderRadius: 999,
            background: isSuccess ? "#000000" : isFailed ? "#dc2626" : "#d97706",
            color: isSuccess ? "#b2fce4" : "#ffffff",
          }}
        >
          {isSuccess ? "Approved" : isFailed ? "Declined" : "Pending"}
        </span>
      </div>

      {/* Total & 4-Instalment Strip */}
      <div style={{ padding: "18px 14px 16px" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: "18px 16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 600, color: "#475569" }}>
            {data.receiverName}
          </p>
          <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: -1, color: "#000000", fontVariantNumeric: "tabular-nums" }}>
            {symbol}
            {formattedTotal}
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 12, fontWeight: 700, color: "#0f766e" }}>
            4 interest-free payments of {symbol}
            {instalment}
          </p>

          {/* 4-step progress circles */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, marginTop: 16 }}>
            {instalments.map((step, i) => (
              <div
                key={step.label}
                style={{
                  padding: "8px 4px",
                  borderRadius: 10,
                  background: step.done ? "#e6fff7" : "#f8fafc",
                  border: step.done ? "1.5px solid #000000" : "1px solid #e2e8f0",
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    margin: "0 auto 4px",
                    borderRadius: "50%",
                    background: step.done ? "#000000" : "#e2e8f0",
                    color: step.done ? "#b2fce4" : "#64748b",
                    fontSize: 10,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#0f172a" }}>
                  {symbol}
                  {instalment}
                </div>
                <div style={{ fontSize: 9, color: "#64748b", marginTop: 1 }}>{step.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Order details */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: 14,
            border: "1px solid #e2e8f0",
            overflow: "hidden",
          }}
        >
          {[
            { label: "Customer", value: data.senderName },
            { label: "Merchant", value: data.receiverName },
            { label: "Order ID", value: data.transactionId.slice(0, 14), mono: true },
            { label: "Schedule Date", value: data.timestamp },
            ...(data.note ? [{ label: "Plan Note", value: data.note }] : []),
          ].map((row, idx, arr) => (
            <div
              key={row.label}
              style={{
                padding: "11px 14px",
                borderBottom: idx < arr.length - 1 ? "1px solid #f1f5f9" : "none",
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <span style={{ fontSize: 12, color: "#64748b" }}>{row.label}</span>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#0f172a",
                  fontFamily: row.mono ? "monospace" : "inherit",
                  textAlign: "right",
                  wordBreak: "break-word",
                }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "8px 0 12px", textAlign: "center", fontSize: 10, color: "#64748b", fontWeight: 600 }}>
        Secured by Afterpay Australia
      </div>
    </div>
  );
};
