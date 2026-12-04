import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const UnionPayReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";
  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "CNY" : data.currency, "¥");
  const formattedAmount = formatMoneyAmount(data.amount, "en-US");

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f8fafc",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#0f172a",
      }}
    >
      {/* UnionPay 3-Color Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #00447c 0%, #006680 100%)",
          padding: "32px 16px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
            <path d="M1 19L4.5 1h7L8 19H1z" fill="#e21836" />
            <path d="M8.5 19L12 1h7l-3.5 18h-7z" fill="#007b85" />
            <path d="M16 19L19.5 1H25l-3.5 18H16z" fill="#ffffff" opacity="0.92" />
          </svg>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>UnionPay 银联</div>
            <div style={{ fontSize: 10, color: "#cbd5e1" }}>QuickPass 云闪付</div>
          </div>
        </div>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            padding: "3px 9px",
            borderRadius: 999,
            background: isSuccess ? "#10b981" : isFailed ? "#ef4444" : "#f59e0b",
            color: "#ffffff",
          }}
        >
          {isSuccess ? "Approved" : isFailed ? "Declined" : "Pending"}
        </span>
      </div>

      <div style={{ padding: "18px 14px" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: "20px 16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 16px rgba(0,68,124,0.07)",
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <p style={{ margin: "0 0 4px", fontSize: 12, color: "#64748b", fontWeight: 600 }}>
            {isSuccess ? "交易成功 · Transaction Approved" : isFailed ? "交易失败 · Declined" : "处理中 · Pending"}
          </p>
          <h2 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 800, color: "#00447c" }}>
            {data.receiverName}
          </h2>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>
            {symbol}
            {formattedAmount}
          </div>
        </div>

        <div style={{ background: "#ffffff", borderRadius: 14, border: "1px solid #e2e8f0", overflow: "hidden" }}>
          {[
            { label: "Cardholder", value: data.senderName },
            { label: "Card Number", value: "6221 **** **** 8842", mono: true },
            { label: "Merchant", value: data.receiverName },
            { label: "Trace Ref", value: `UP-${data.transactionId.slice(0, 12)}`, mono: true },
            { label: "Date & Time", value: data.timestamp },
            ...(data.note ? [{ label: "Memo", value: data.note }] : []),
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
