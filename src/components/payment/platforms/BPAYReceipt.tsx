import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const BPAYReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";
  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "AUD" : data.currency, "A$");
  const formattedAmount = formatMoneyAmount(data.amount, "en-AU");

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f0f7fc",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#0f172a",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #003366 0%, #005b9f 100%)",
          padding: "32px 16px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              border: "2px solid #00aeef",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 14,
            }}
          >
            B
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 16 }}>BPAY</div>
            <div style={{ fontSize: 10, color: "#bae6fd", fontWeight: 600 }}>Australian Bill Payment</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "18px 14px" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: "20px 16px",
            border: "1px solid #bae6fd",
            boxShadow: "0 4px 16px rgba(0,51,102,0.08)",
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 800, color: isSuccess ? "#0284c7" : isFailed ? "#dc2626" : "#d97706", textTransform: "uppercase" }}>
            {isSuccess ? "BPAY Payment Submitted" : isFailed ? "BPAY Payment Failed" : "Scheduled BPAY Payment"}
          </p>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#003366", fontVariantNumeric: "tabular-nums" }}>
            {symbol}
            {formattedAmount}
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 13, fontWeight: 600, color: "#475569" }}>
            Biller: {data.receiverName}
          </p>
        </div>

        <div style={{ background: "#ffffff", borderRadius: 14, border: "1px solid #bae6fd", overflow: "hidden" }}>
          {[
            { label: "Biller Code", value: "75556", mono: true },
            { label: "Customer Ref (CRN)", value: data.receiverId || "4920 1842 9910", mono: true },
            { label: "Paid By", value: data.senderName },
            { label: "Receipt Number", value: `BP-${data.transactionId.slice(0, 12)}`, mono: true },
            { label: "Date & Time", value: data.timestamp },
            ...(data.note ? [{ label: "Bill Note", value: data.note }] : []),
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
