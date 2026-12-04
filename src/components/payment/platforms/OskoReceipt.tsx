import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const OskoReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";
  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "AUD" : data.currency, "A$");
  const formattedAmount = formatMoneyAmount(data.amount, "en-AU");

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f8fafc",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#0f172a",
      }}
    >
      <div
        style={{
          background: "#0f172a",
          padding: "32px 16px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "#ff5a00",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 12,
              color: "#ffffff",
            }}
          >
            O
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>Osko by BPAY</div>
            <div style={{ fontSize: 10, color: "#fdba74", fontWeight: 600 }}>Faster Bank Payment</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "18px 14px" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: "20px 16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 16px rgba(15,23,42,0.06)",
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "4px 12px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 800,
              background: isSuccess ? "#ecfdf5" : isFailed ? "#fef2f2" : "#fffbeb",
              color: isSuccess ? "#047857" : isFailed ? "#b91c1c" : "#b45309",
              marginBottom: 10,
            }}
          >
            {isSuccess ? "Paid in Seconds via Osko" : isFailed ? "Transfer Declined" : "Transfer Pending"}
          </span>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>
            {symbol}
            {formattedAmount}
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 13, fontWeight: 600, color: "#475569" }}>
            Paid to {data.receiverName}
          </p>
        </div>

        <div style={{ background: "#ffffff", borderRadius: 14, border: "1px solid #e2e8f0", overflow: "hidden" }}>
          {[
            { label: "From", value: `${data.senderName} · Everyday Account` },
            { label: "To", value: data.receiverName },
            { label: "BSB / PayID Ref", value: data.receiverId || "BSB 062-000 •••• 4812", mono: true },
            { label: "Lodgement Ref", value: `OSK-${data.transactionId.slice(0, 10)}`, mono: true },
            { label: "Date & Time", value: data.timestamp },
            ...(data.note ? [{ label: "Reference", value: data.note }] : []),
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
              <span style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", fontFamily: row.mono ? "monospace" : "inherit", textAlign: "right", wordBreak: "break-word" }}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
