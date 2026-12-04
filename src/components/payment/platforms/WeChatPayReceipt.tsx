import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

export const WeChatPayReceipt = ({ data }: { data: TransactionData }) => {
  const isSuccess = data.status === "success";
  const isFailed = data.status === "failed";
  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "CNY" : data.currency, "¥");
  const formattedAmount = formatMoneyAmount(data.amount, "en-US");

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#ffffff",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#191919",
      }}
    >
      {/* Top WeChat Pay Green Minimal Status Hero */}
      <div style={{ padding: "40px 20px 26px", textAlign: "center" }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: isSuccess ? "#07c160" : isFailed ? "#fa5151" : "#ffc300",
            margin: "0 auto 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isSuccess ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : isFailed ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <span style={{ color: "#ffffff", fontWeight: 900, fontSize: 18 }}>…</span>
          )}
        </div>

        <p style={{ margin: "0 0 18px", fontSize: 14, fontWeight: 600, color: isSuccess ? "#07c160" : isFailed ? "#fa5151" : "#d97706" }}>
          {isSuccess ? "支付成功 · Paid" : isFailed ? "支付失败 · Failed" : "待确认 · Pending"}
        </p>

        <p style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 600, color: "#191919" }}>
          {data.receiverName}
        </p>
        <div style={{ fontSize: 38, fontWeight: 800, color: "#191919", letterSpacing: -0.8, fontVariantNumeric: "tabular-nums" }}>
          <span style={{ fontSize: 24, marginRight: 2 }}>{symbol}</span>
          {formattedAmount}
        </div>
      </div>

      {/* Divider + Crisp Info Rows */}
      <div style={{ margin: "0 20px", borderTop: "1px solid #ededed", paddingTop: 14 }}>
        {[
          { label: "Status", value: isSuccess ? "Paid in full" : isFailed ? "Declined" : "Clearing" },
          { label: "Payer", value: data.senderName },
          { label: "Payment Method", value: "WeChat Wallet / Linked Card" },
          { label: "Time", value: data.timestamp },
          { label: "Transaction ID", value: `42000024${data.transactionId.replace(/[^A-Z0-9]/gi, "").slice(0, 10)}`, mono: true },
          ...(data.note ? [{ label: "Merchant Note", value: data.note }] : []),
        ].map((row) => (
          <div
            key={row.label}
            style={{
              padding: "7px 0",
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 12, color: "#7f7f7f" }}>{row.label}</span>
            <span style={{ fontSize: 12, color: "#191919", fontWeight: 500, fontFamily: row.mono ? "monospace" : "inherit", textAlign: "right", wordBreak: "break-word" }}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Signature WeChat Pay Bottom Action */}
      <div style={{ marginTop: "auto", padding: "24px 20px 16px", textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            minWidth: 168,
            padding: "9px 24px",
            borderRadius: 8,
            background: "#f2f2f2",
            color: "#07c160",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          完成 · Done
        </div>
      </div>
    </div>
  );
};
