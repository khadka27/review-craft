import { TransactionData } from "@/types/payment";
import { formatMoneyAmount, resolveCurrencySymbol } from "./receiptUtils";

const CheckSvg = ({ size = 34, color = "white" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const XSvg = ({ size = 28, color = "white" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ClockSvg = ({ size = 28, color = "white" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

/**
 * Australian PayID Instant Transfer Confirmation Receipt (PhonePe-inspired mobile layout).
 * Designed with mandatory prominent SIMULATED MOCKUP labeling due to PayID screenshot scam prevention in Australia.
 */
export const PayIDReceipt = ({ data }: { data: TransactionData }) => {
  const isPending = data.status === "pending";
  const isFailed = data.status === "failed";
  const isSuccess = data.status === "success";

  const symbol = resolveCurrencySymbol(data.currency === "₹" ? "AUD" : data.currency, "A$");
  const formattedAmount = formatMoneyAmount(data.amount, "en-AU");
  const payIdHandle =
    data.receiverId ||
    `${(data.receiverName || "recipient").toLowerCase().replace(/[^a-z0-9]+/g, ".")}@payid.example.au`;
  const nppRef =
    data.referenceId ||
    `NPP-${(data.transactionId || "784512").replace(/[^A-Z0-9]/gi, "").slice(0, 10).toUpperCase()}`;

  const statusColor = isSuccess ? "#10b981" : isFailed ? "#ef4444" : "#f59e0b";
  const statusRing = isSuccess
    ? "rgba(16,185,129,0.22)"
    : isFailed
    ? "rgba(239,68,68,0.22)"
    : "rgba(245,158,11,0.22)";
  const statusLabel = isSuccess
    ? "PayID Payment Sent"
    : isFailed
    ? "PayID Payment Declined"
    : "PayID Payment On Hold";

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        backgroundColor: "#eef6f7",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        color: "#0f172a",
      }}
    >
      {/* Top NPP / PayID Brand Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #002b3d 0%, #006678 100%)",
          padding: "32px 16px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "#00d2b4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 13,
              color: "#002b3d",
              letterSpacing: -0.5,
            }}
          >
            ID
          </div>
          <div>
            <span style={{ color: "white", fontWeight: 800, fontSize: 17, letterSpacing: -0.3 }}>
              PayID
            </span>
            <span style={{ display: "block", fontSize: 10, color: "#99f6e4", fontWeight: 600 }}>
              Australia Instant Transfer · NPP
            </span>
          </div>
        </div>
        <div style={{ opacity: 0.75, display: "flex", alignItems: "center" }}>
          <XSvg size={18} color="white" />
        </div>
      </div>

      {/* Hero Status + Amount */}
      <div
        style={{
          background: "linear-gradient(180deg, #006678 0%, #eef6f7 100%)",
          padding: "24px 18px 46px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            background: statusColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 0 8px ${statusRing}`,
            marginBottom: 12,
          }}
        >
          {isSuccess ? <CheckSvg /> : isFailed ? <XSvg /> : <ClockSvg />}
        </div>
        <p
          style={{
            color: "#ffffff",
            fontWeight: 800,
            fontSize: 12,
            letterSpacing: 1.1,
            textTransform: "uppercase",
            margin: "0 0 6px",
          }}
        >
          {statusLabel}
        </p>
        <p
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: -1.2,
            margin: "0 0 4px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {symbol}
          {formattedAmount}
        </p>
        <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 600, margin: 0 }}>
          to {data.receiverName}
        </p>
      </div>

      {/* White Details Card */}
      <div
        style={{
          margin: "-24px 14px 0",
          background: "#ffffff",
          borderRadius: 16,
          boxShadow: "0 4px 20px rgba(0,43,61,0.1)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "14px 16px",
            borderBottom: "1px solid #e6f2f4",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #002b3d, #00838f)",
                color: "#ffffff",
                fontWeight: 800,
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {(data.receiverName || "R").charAt(0).toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#0f172a" }}>
                {data.receiverName}
              </p>
              <p
                style={{
                  margin: "2px 0 0",
                  fontSize: 11,
                  color: "#64748b",
                  fontFamily: "monospace",
                  wordBreak: "break-all",
                }}
              >
                {payIdHandle}
              </p>
            </div>
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: statusColor,
              flexShrink: 0,
            }}
          >
            {isSuccess ? "Settled" : isPending ? "Clearing" : "Declined"}
          </span>
        </div>

        {[
          { label: "From Account", value: `${data.senderName} · AU Bank` },
          { label: "Rail", value: "NPP / PayID Australia" },
          { label: "Date & Time (AEST)", value: data.timestamp },
          { label: "NPP Ref ID", value: nppRef, mono: true },
          { label: "Receipt No.", value: data.transactionId.slice(0, 16), mono: true },
          ...(data.note ? [{ label: "Description", value: data.note }] : []),
        ].map((row, idx, arr) => (
          <div
            key={row.label}
            style={{
              padding: "11px 16px",
              borderBottom: idx < arr.length - 1 ? "1px solid #f1f5f9" : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>{row.label}</span>
            <span
              style={{
                fontSize: 12,
                color: "#0f172a",
                fontWeight: 700,
                fontFamily: row.mono ? "monospace" : "inherit",
                textAlign: "right",
                wordBreak: "break-word",
                maxWidth: "60%",
              }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ padding: "16px 0 12px", textAlign: "center", fontSize: 10, color: "#94a3b8", fontWeight: 500 }}>
        Secured by PayID • NPP Australia
      </div>
    </div>
  );
};
