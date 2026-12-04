import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const BeemReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";
  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "AUD" : data.currency, "A$");
  const formattedAmount = formatMoneyAmount(data.amount, "en-AU");
  const handle = `@${(data.receiverName || "friend").toLowerCase().replace(/[^a-z0-9]+/g, "")}`;

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f6f5ff",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#1e1b4b",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #512da8 0%, #00b0ff 100%)",
          padding: "32px 16px 26px",
          textAlign: "center",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.4, marginBottom: 8 }}>
          beem
        </div>
        <div style={{ fontSize: 34, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
          {symbol}
          {formattedAmount}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.92, marginTop: 4 }}>
          {isSuccess ? `Beemed to ${handle}` : isFailed ? `Failed to ${handle}` : `Sending to ${handle}`}
        </div>
      </div>

      <div style={{ padding: "16px 14px" }}>
        {data.note && (
          <div
            style={{
              background: "#ede9fe",
              color: "#4c1d95",
              padding: "10px 14px",
              borderRadius: 14,
              fontSize: 13,
              fontWeight: 600,
              textAlign: "center",
              marginBottom: 14,
            }}
          >
            &ldquo;{data.note}&rdquo;
          </div>
        )}

        <div style={{ background: "#ffffff", borderRadius: 14, border: "1px solid #e2e8f0", overflow: "hidden" }}>
          {[
            { label: "Status", value: isSuccess ? "Completed" : isFailed ? "Failed" : "Pending" },
            { label: "From", value: data.senderName },
            { label: "To", value: `${data.receiverName} (${handle})` },
            { label: "Beem ID", value: data.transactionId.slice(0, 14), mono: true },
            { label: "Timestamp", value: data.timestamp },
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
