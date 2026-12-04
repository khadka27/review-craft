import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const AlipayReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";
  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "CNY" : data.currency, "¥");
  const formattedAmount = formatMoneyAmount(data.amount, "en-US");
  const tradeNo = `20261204220014${(data.transactionId || "987654").replace(/[^0-9]/g, "").padEnd(8, "4").slice(0, 8)}`;

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#f5f7fa",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#111827",
      }}
    >
      {/* Alipay Classic Blue Header */}
      <div
        style={{
          background: "#1677ff",
          padding: "32px 16px 26px",
          textAlign: "center",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: isSuccess ? "#ffffff" : isFailed ? "#fee2e2" : "#fef3c7",
            color: isSuccess ? "#1677ff" : isFailed ? "#dc2626" : "#d97706",
            margin: "0 auto 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 900,
            fontSize: 20,
          }}
        >
          {isSuccess ? "✓" : isFailed ? "✕" : "…"}
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
          {isSuccess ? "支付成功 · Payment Successful" : isFailed ? "交易关闭 · Payment Failed" : "处理中 · Pending"}
        </div>
        <div style={{ fontSize: 12, opacity: 0.9 }}>Alipay 支付宝</div>
      </div>

      {/* Main White Card */}
      <div
        style={{
          margin: "-14px 12px 0",
          background: "#ffffff",
          borderRadius: 14,
          padding: "18px 16px",
          boxShadow: "0 4px 16px rgba(22,119,255,0.08)",
          textAlign: "center",
        }}
      >
        <p style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 600, color: "#4b5563" }}>
          {data.receiverName}
        </p>
        <div style={{ fontSize: 34, fontWeight: 800, color: "#111827", fontVariantNumeric: "tabular-nums" }}>
          {symbol}
          {formattedAmount}
        </div>
      </div>

      <div
        style={{
          margin: "12px 12px 0",
          background: "#ffffff",
          borderRadius: 14,
          overflow: "hidden",
          border: "1px solid #eef2f7",
        }}
      >
        {[
          { label: "Payee / Merchant", value: data.receiverName },
          { label: "Payer", value: data.senderName },
          { label: "Payment Method", value: "Alipay Balance / Linked Card" },
          { label: "Create Time", value: data.timestamp },
          { label: "Trade No.", value: tradeNo, mono: true },
          ...(data.note ? [{ label: "Remark", value: data.note }] : []),
        ].map((row, idx, arr) => (
          <div
            key={row.label}
            style={{
              padding: "11px 14px",
              borderBottom: idx < arr.length - 1 ? "1px solid #f3f4f6" : "none",
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 12, color: "#6b7280" }}>{row.label}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#111827", fontFamily: row.mono ? "monospace" : "inherit", textAlign: "right", wordBreak: "break-word" }}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ padding: "14px 12px 12px", textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 28px",
            borderRadius: 8,
            border: "1px solid #1677ff",
            color: "#1677ff",
            fontWeight: 700,
            fontSize: 13,
            background: "#ffffff",
          }}
        >
          完成 · Done
        </div>
      </div>
    </div>
  );
};
