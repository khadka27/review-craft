import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const ZipReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";

  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "AUD" : data.currency, "A$");
  const totalNum = parseFloat((data.amount || "0").replace(/[^0-9.-]/g, "")) || 0;
  const formattedTotal = formatMoneyAmount(data.amount, "en-AU");
  const weekly = Math.max(10, totalNum / 4).toLocaleString("en-AU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f5f3ff",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#1e1b4b",
      }}
    >
      {/* Zip Deep Obsidian Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #1a085d 0%, #371b94 100%)",
          padding: "32px 16px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              background: "#aa8fff",
              color: "#1a085d",
              fontWeight: 900,
              fontSize: 14,
              padding: "3px 10px",
              borderRadius: 8,
              letterSpacing: -0.3,
            }}
          >
            zip
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#e9d5ff" }}>
            Zip Pay Australia
          </span>
        </div>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            padding: "4px 9px",
            borderRadius: 999,
            background: isSuccess ? "#10b981" : isFailed ? "#ef4444" : "#f59e0b",
            color: "#ffffff",
          }}
        >
          {isSuccess ? "Confirmed" : isFailed ? "Declined" : "Pending"}
        </span>
      </div>

      <div style={{ padding: "18px 14px" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: "20px 16px",
            border: "1px solid #e9d5ff",
            boxShadow: "0 4px 18px rgba(26,8,93,0.08)",
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <p style={{ margin: "0 0 4px", fontSize: 12, color: "#6b7280", fontWeight: 600 }}>
            Zip Order Authorised
          </p>
          <h2 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 800, color: "#1a085d" }}>
            {data.receiverName}
          </h2>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#1a085d", fontVariantNumeric: "tabular-nums" }}>
            {symbol}
            {formattedTotal}
          </div>
          <div
            style={{
              marginTop: 10,
              display: "inline-block",
              padding: "5px 12px",
              borderRadius: 999,
              background: "#f3e8ff",
              color: "#5b21b6",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            Interest Free · Est. {symbol}
            {weekly}/wk repayment
          </div>
        </div>

        <div
          style={{
            background: "#ffffff",
            borderRadius: 14,
            border: "1px solid #e9d5ff",
            overflow: "hidden",
          }}
        >
          {[
            { label: "Account Holder", value: data.senderName },
            { label: "Merchant", value: data.receiverName },
            { label: "Zip Reference", value: `ZIP-${data.transactionId.slice(0, 12)}`, mono: true },
            { label: "Timestamp", value: data.timestamp },
            ...(data.note ? [{ label: "Description", value: data.note }] : []),
          ].map((row, idx, arr) => (
            <div
              key={row.label}
              style={{
                padding: "11px 14px",
                borderBottom: idx < arr.length - 1 ? "1px solid #f3f0ff" : "none",
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <span style={{ fontSize: 12, color: "#6b7280" }}>{row.label}</span>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#1e1b4b",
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

      <div style={{ padding: "8px 0 12px", textAlign: "center", fontSize: 10, color: "#6d28d9", fontWeight: 600 }}>
        Secured by Zip Australia
      </div>
    </div>
  );
};
