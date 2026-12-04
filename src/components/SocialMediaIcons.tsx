import React from "react";
import { Apple } from "lucide-react";

interface IconProps {
  size?: number;
  className?: string;
}

export const RedditIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#FF4500"
      d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"
    />
  </svg>
);

export const TwitterIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#1DA1F2"
      d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
    />
  </svg>
);

export const InstagramIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <defs>
      <radialGradient id="instagram-gradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#833ab4" />
        <stop offset="50%" stopColor="#fd1d1d" />
        <stop offset="100%" stopColor="#fcb045" />
      </radialGradient>
    </defs>
    <path
      fill="url(#instagram-gradient)"
      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
    />
  </svg>
);

export const FacebookIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#1877F2"
      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
    />
  </svg>
);

export const GoogleIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.27-2.09 3.56-5.17 3.56-8.65z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.92l-3.87-3a7.18 7.18 0 0 1-10.67-3.77H1.4v3.09A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.39 14.31a7.2 7.2 0 0 1 0-4.62V6.6H1.4a12 12 0 0 0 0 10.8l3.99-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.77 0 3.36.61 4.61 1.81l3.45-3.45A11.98 11.98 0 0 0 12 0 12 12 0 0 0 1.4 6.6l3.99 3.09A7.17 7.17 0 0 1 12 4.77z"
    />
  </svg>
);

export const TrustpilotIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#00B67A"
      d="M12 0l3.708 7.514L24 8.729l-6 5.847L19.416 24 12 20.029 4.584 24 6 14.576 0 8.729l8.292-1.215L12 0z"
    />
  </svg>
);

export const YelpIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#FF1A1A"
      d="M12.271.333c-.658 0-1.2.542-1.2 1.2v9.6c0 .658.542 1.2 1.2 1.2s1.2-.542 1.2-1.2v-9.6c0-.658-.542-1.2-1.2-1.2zm6.929 3.6c-.329-.569-.958-.763-1.527-.434l-8.314 4.8c-.569.329-.763.958-.434 1.527.329.569.958.763 1.527.434l8.314-4.8c.569-.329.763-.958.434-1.527zm-13.858 0c-.329.569-.135 1.198.434 1.527l8.314 4.8c.569.329 1.198.135 1.527-.434.329-.569.135-1.198-.434-1.527l-8.314-4.8c-.569-.329-1.198-.135-1.527.434zm6.929 7.2c-.658 0-1.2.542-1.2 1.2v9.6c0 .658.542 1.2 1.2 1.2s1.2-.542 1.2-1.2v-9.6c0-.658-.542-1.2-1.2-1.2z"
    />
  </svg>
);

export const AmazonIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#FF9900"
      d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726-1.548.41-3.156.615-4.83.615-3.268 0-6.31-.665-9.115-1.994-.302-.143-.49-.23-.565-.26-.12-.047-.18-.1-.18-.16 0-.04.016-.086.048-.126zm23.696-4.055c-.353-.19-.695-.3-1.027-.33-.332-.03-.66.04-.985.21-.325.17-.624.42-.897.75-.273.33-.51.72-.71 1.17-.2.45-.36.96-.48 1.53-.12.57-.18 1.17-.18 1.8 0 .63.06 1.23.18 1.8.12.57.28 1.08.48 1.53.2.45.437.84.71 1.17.273.33.572.58.897.75.325.17.653.24.985.21.332-.03.674-.14 1.027-.33.353-.19.695-.46 1.027-.81.332-.35.624-.78.877-1.29.253-.51.46-1.08.62-1.71.16-.63.24-1.31.24-2.04 0-.73-.08-1.41-.24-2.04-.16-.63-.367-1.2-.62-1.71-.253-.51-.545-.94-.877-1.29-.332-.35-.674-.62-1.027-.81z"
    />
  </svg>
);

export const YoutubeIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#FF0000"
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
    />
  </svg>
);

export const LinkedinIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#0077B5"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

export const TiktokIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#000000"
      d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    />
  </svg>
);

export const DiscordIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#5865F2"
      d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"
    />
  </svg>
);

export const SteamIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#1B2838"
      d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.624 0 11.999-5.375 11.999-12S18.603.001 11.979.001zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm8.397-9.209c0 1.662-1.353 3.015-3.015 3.015-1.665 0-3.015-1.353-3.015-3.015 0-1.665 1.35-3.015 3.015-3.015 1.663 0 3.015 1.35 3.015 3.015zm-5.273-.005c0 1.252 1.013 2.266 2.265 2.266 1.249 0 2.266-1.014 2.266-2.266 0-1.251-1.017-2.265-2.266-2.265-1.252 0-2.265 1.014-2.265 2.265z"
    />
  </svg>
);

export const ImdbIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#F5C518"
      d="M22.32 5.908H24v12.184h-1.68V5.908zM0 5.908h4.615l1.846 6.4 1.846-6.4H12.8v12.184H9.23V9.831l-1.846 8.261H5.538L3.692 9.831v8.261H0V5.908zm14.769 0h1.846v12.184h-1.846V5.908zm-2.462 0h1.846v12.184h-1.846V5.908z"
    />
  </svg>
);

export const PaytmIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/paytm.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain scale-110 ${className}`}
    loading="lazy"
    alt="Paytm"
  />
);

export const StripeIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/stripe.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain scale-110 ${className}`}
    loading="lazy"
    alt="Stripe"
  />
);

export const UPIIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/BHIM-UPI.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain scale-110 ${className}`}
    loading="lazy"
    alt="UPI"
  />
);

export const PhonePeIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/phone-pe.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain ${className}`}
    loading="lazy"
    alt="PhonePe"
  />
);

export const GoogleWalletIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/google-wallet.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain ${className}`}
    loading="lazy"
    alt="Google Wallet"
  />
);

export const GooglePayIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/g-pay.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain scale-110 ${className}`}
    loading="lazy"
    alt="Google Pay"
  />
);

export const AppleIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/apple-pay.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain scale-110 ${className}`}
    loading="lazy"
    alt="Apple Pay"
  />
);

export const CashAppIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/cash-app.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain ${className}`}
    loading="lazy"
    alt="Cash App"
  />
);

export const VenmoIcon = ({ size = 20, className = "" }: IconProps) => (
  <img
    src="/icons/payment/Venmo.png"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-contain ${className}`}
    loading="lazy"
    alt="Venmo"
  />
);

export const FonepayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#ED1C24" />
    <path
      d="M8 17V7h8v2.2h-5.3v1.9h4.5v2.1h-4.5V17H8z"
      fill="#FFFFFF"
    />
  </svg>
);

// ── Global Payment Platform Authentic Brand Icons ────────────────────────
export const PayPalIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <path d="M7.076 21.337H2.47a.64.64 0 0 1-.633-.74L4.858 2.37A.96.96 0 0 1 5.807 1.6h7.034c2.81 0 4.79.62 5.885 1.844 1.05 1.173 1.253 2.87.603 5.044-.022.072-.047.143-.073.214-.827 3.51-3.23 5.378-7.14 5.378H9.682a.853.853 0 0 0-.843.722l-.994 6.29a.427.427 0 0 1-.422.368z" fill="#003087"/>
    <path d="M18.256 8.702c-.827 3.51-3.23 5.378-7.14 5.378H8.682a.853.853 0 0 0-.843.722L6.5 22.42a.533.533 0 0 0 .527.616h3.914a.8.8 0 0 0 .79-.676l.817-5.176a.853.853 0 0 1 .843-.722h1.564c3.486 0 6.22-1.417 7.022-5.497.336-1.71.077-3.136-.72-4.14a4.13 4.13 0 0 0-2.001-1.127 6.42 6.42 0 0 1-.998 2.004z" fill="#0079C1"/>
    <path d="M17.258 6.698a6.38 6.38 0 0 0-.998-1.045C15.165 4.43 13.185 3.81 10.375 3.81H5.807a.96.96 0 0 0-.949.77L2.47 20.597a.64.64 0 0 0 .633.74h4.606l1.347-8.536a.853.853 0 0 1 .843-.722h2.434c3.91 0 6.313-1.868 7.14-5.378.026-.07.051-.142.073-.214.24-.805.28-1.554.12-2.193a3.57 3.57 0 0 0-.668 1.404z" fill="#00457C"/>
  </svg>
);

export const ZelleIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#7414CA">
    <path d="M13.559 24h-2.841a.483.483 0 0 1-.483-.483v-2.765H5.638a.667.667 0 0 1-.666-.666v-2.234a.67.67 0 0 1 .142-.412l8.139-10.382h-7.25a.667.667 0 0 1-.667-.667V3.914c0-.367.299-.666.666-.666h4.23V.483c0-.266.217-.483.483-.483h2.841c.266 0 .483.217.483.483v2.765h4.323c.367 0 .666.299.666.666v2.137a.67.67 0 0 1-.141.41l-8.19 10.481h7.665c.367 0 .666.299.666.666v2.477a.667.667 0 0 1-.666.667h-4.32v2.765a.483.483 0 0 1-.483.483Z" fill="currentColor"/>
  </svg>
);

export const InteracIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="11" fill="#FFB81C"/>
    <path d="M15.5 8.2h-3.8c-.4 0-.8.3-.8.7v6.2c0 .4.4.7.8.7h3.8c.4 0 .8-.3.8-.7V8.9c0-.4-.4-.7-.8-.7z" fill="#000"/>
    <path d="M7 10.5h2.2v4.2H7z" fill="#000"/>
    <path d="M10.2 12.6l2.1-2.1v4.2z" fill="#FFB81C"/>
    <path d="M12.3 8.2L9.5 12l2.8 3.8h2.2L11.7 12l2.8-3.8z" fill="#000"/>
  </svg>
);

export const WeroIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#001B3A"/>
    <path d="M4.5 7.5L7.8 17h2.2l2-6.5 2 6.5h2.2l3.3-9.5h-2.4l-2 6.8-2-6.8h-2.2l-2 6.8-2-6.8H4.5z" fill="url(#weroGrad)"/>
    <defs>
      <linearGradient id="weroGrad" x1="4.5" y1="7.5" x2="19.5" y2="17" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00E599"/>
        <stop offset="1" stopColor="#00B4D8"/>
      </linearGradient>
    </defs>
  </svg>
);

export const IDEALIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#002D62"/>
    <path d="M13.8 6.5c-2.4 0-4.3 1.8-4.3 4.2v2.6c0 2.4 1.9 4.2 4.3 4.2 2.4 0 4.3-1.8 4.3-4.2v-2.6c0-2.4-1.9-4.2-4.3-4.2zm2.1 6.8c0 1.2-1 2.1-2.1 2.1s-2.1-.9-2.1-2.1v-2.6c0-1.2 1-2.1 2.1-2.1s2.1.9 2.1 2.1v2.6z" fill="#CC0066"/>
    <path d="M6.5 7.5h2.2v9H6.5z" fill="#FFFFFF"/>
    <circle cx="7.6" cy="5.5" r="1.1" fill="#FFFFFF"/>
  </svg>
);

export const BancontactIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#F8FAFC"/>
    <path d="M4 6.5h7.5a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H4z" fill="#005499"/>
    <path d="M20 17.5h-7.5a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4H20z" fill="#FFCC00"/>
  </svg>
);

export const BizumIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="11" fill="#00BAC6"/>
    <circle cx="12" cy="12" r="7" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="30 8"/>
    <circle cx="12" cy="12" r="2.8" fill="#FFFFFF"/>
  </svg>
);

export const SatispayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#FD3B31"/>
    <path d="M7 16.5l4.8-9h1.4l4.8 9h-2.5l-3-6-3 6H7z" fill="#FFFFFF"/>
    <circle cx="12" cy="10.5" r="1.8" fill="#FFFFFF"/>
  </svg>
);

export const BLIKIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#1C1C1E"/>
    <path d="M5.5 8h2.2v8H5.5zm4 0h2.2v8H9.5zm4 0h2.2v8h-2.2z" fill="#FFFFFF"/>
    <circle cx="18.5" cy="14.5" r="1.5" fill="#EB0029"/>
  </svg>
);

export const MBWayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#E20613"/>
    <path d="M6 16V8l3 4.5L12 8v8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 8h2.5a2 2 0 0 1 0 4H14v4h2.5a2 2 0 0 0 0-4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

export const TWINTIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#000000"/>
    <path d="M12 4v16M4 12h16" stroke="#00D26A" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="3" fill="#FFFFFF"/>
  </svg>
);

export const SwishIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#FFFFFF"/>
    <path d="M7.5 14c-1.5-2.2-.8-4.8 1.4-6 2.2-1.2 5-.4 6.2 1.8" stroke="#EC1C4B" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M16.5 10c1.5 2.2.8 4.8-1.4 6-2.2 1.2-5 .4-6.2-1.8" stroke="#00B4D8" strokeWidth="2.4" strokeLinecap="round"/>
  </svg>
);

export const VippsIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#FF5B24"/>
    <path d="M7 9.5c.8 4.5 3 6.5 5 6.5s4.2-2 5-6.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round"/>
  </svg>
);

export const MobilePayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#4472C4"/>
    <path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#5BF2FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const STCPayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#4F008C"/>
    <path d="M7 14.5c.8 1.5 2.2 2 4 2 2.2 0 4-1 4-2.8 0-3.5-7.5-1.5-7.5-5C7.5 6.8 9.5 5.5 12 5.5c1.8 0 3.2.6 4 1.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="17.5" cy="7.5" r="1.5" fill="#FF375E"/>
  </svg>
);

export const KNETIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#007A3D"/>
    <path d="M6 7v10M10 7v10M14 7l4 10M18 7v10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PayShapIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#00843D"/>
    <path d="M6 12l4-5h4l-4 5 4 5h-4l-4-5z" fill="#FFB81C"/>
    <path d="M12 12l4-5h4l-4 5 4 5h-4l-4-5z" fill="#FFFFFF"/>
  </svg>
);

const STATIC_ICON_FACTORIES: Record<
  string,
  (props: IconProps) => React.ReactElement
> = {
  appstore: (props) => <Apple {...props} />,
  paytm: (props) => <PaytmIcon {...props} />,
  stripe: (props) => <StripeIcon {...props} />,
  googlepay: (props) => <GooglePayIcon {...props} />,
  upi: (props) => <UPIIcon {...props} />,
  phonepay: (props) => <PhonePeIcon {...props} />,
  phonepe: (props) => <PhonePeIcon {...props} />,
  googlewallet: (props) => <GoogleWalletIcon {...props} />,
  applepay: (props) => <AppleIcon {...props} />,
  venmo: (props) => <VenmoIcon {...props} />,
  fonepay: (props) => <FonepayIcon {...props} />,
  cashapp: (props) => <CashAppIcon {...props} />,
  // New global platforms
  paypal: (props) => <PayPalIcon {...props} />,
  zelle: (props) => <ZelleIcon {...props} />,
  interac: (props) => <InteracIcon {...props} />,
  wero: (props) => <WeroIcon {...props} />,
  ideal: (props) => <IDEALIcon {...props} />,
  bancontact: (props) => <BancontactIcon {...props} />,
  bizum: (props) => <BizumIcon {...props} />,
  satispay: (props) => <SatispayIcon {...props} />,
  blik: (props) => <BLIKIcon {...props} />,
  mbway: (props) => <MBWayIcon {...props} />,
  twint: (props) => <TWINTIcon {...props} />,
  swish: (props) => <SwishIcon {...props} />,
  vipps: (props) => <VippsIcon {...props} />,
  mobilepay: (props) => <MobilePayIcon {...props} />,
  stcpay: (props) => <STCPayIcon {...props} />,
  knet: (props) => <KNETIcon {...props} />,
  payshap: (props) => <PayShapIcon {...props} />,
  // Australia & China Payment platforms
  payid: (props) => <PayIDIcon {...props} />,
  afterpay: (props) => <AfterpayIcon {...props} />,
  zip: (props) => <ZipIcon {...props} />,
  osko: (props) => <OskoIcon {...props} />,
  bpay: (props) => <BPAYIcon {...props} />,
  beem: (props) => <BeemIcon {...props} />,
  alipay: (props) => <AlipayIcon {...props} />,
  wechatpay: (props) => <WeChatPayIcon {...props} />,
  unionpay: (props) => <UnionPayIcon {...props} />,
  // Australia & China Review platforms
  "google-au": (props) => <GoogleIcon {...props} />,
  productreview: (props) => <ProductReviewIcon {...props} />,
  hipages: (props) => <HipagesIcon {...props} />,
  airtasker: (props) => <AirtaskerIcon {...props} />,
  oneflare: (props) => <OneflareIcon {...props} />,
  wordofmouth: (props) => <WordOfMouthIcon {...props} />,
  dianping: (props) => <DianpingIcon {...props} />,
  tripcom: (props) => <TripcomIcon {...props} />,
  xiaohongshu: (props) => <XiaohongshuIcon {...props} />,
  taobao: (props) => <TaobaoIcon {...props} />,
  jd: (props) => <JDIcon {...props} />,
};

export const getPlatformIcon = (platform: string, size = 20) => {
  const iconProps = { size, className: "inline-block" };

  const staticIconFactory = STATIC_ICON_FACTORIES[platform];
  if (staticIconFactory) {
    return staticIconFactory(iconProps);
  }

  switch (platform) {
    case "reddit":
      return <RedditIcon {...iconProps} />;
    case "twitter":
      return <TwitterIcon {...iconProps} />;
    case "instagram":
      return <InstagramIcon {...iconProps} />;
    case "facebook":
      return <FacebookIcon {...iconProps} />;
    case "google":
      return <GoogleIcon {...iconProps} />;
    case "trustpilot":
      return <TrustpilotIcon {...iconProps} />;
    case "yelp":
      return <YelpIcon {...iconProps} />;
    case "amazon":
      return <AmazonIcon {...iconProps} />;
    case "youtube":
      return <YoutubeIcon {...iconProps} />;
    case "linkedin":
      return <LinkedinIcon {...iconProps} />;
    case "tiktok":
      return <TiktokIcon {...iconProps} />;
    case "discord":
      return <DiscordIcon {...iconProps} />;
    case "steam":
      return <SteamIcon {...iconProps} />;
    case "imdb":
      return <ImdbIcon {...iconProps} />;
    case "airbnb":
      return <YelpIcon {...iconProps} />;
    case "tripadvisor":
      return <TrustpilotIcon {...iconProps} />;
    case "shopify":
      return <AmazonIcon {...iconProps} />;
    case "playstore":
      return <GoogleIcon {...iconProps} />;
    case "fiverr":
      return <LinkedinIcon {...iconProps} />;
    case "booking":
      return <TrustpilotIcon {...iconProps} />;
    case "ecommerce":
      return <AmazonIcon {...iconProps} />;
    case "testimonial":
      return <LinkedinIcon {...iconProps} />;
    case "generic5star":
    case "generic-5-star":
      return <TrustpilotIcon {...iconProps} />;
    case "generic1star":
    case "generic-1-star":
      return <YelpIcon {...iconProps} />;
    case "clutch":
      return <ClutchIcon {...iconProps} />;
    case "bbb":
      return <BBBIcon {...iconProps} />;
    case "consumerreports":
      return <ConsumerReportsIcon {...iconProps} />;
    case "g2":
      return <G2Icon {...iconProps} />;
    case "capterra":
      return <CapterraIcon {...iconProps} />;
    case "angi":
      return <AngiIcon {...iconProps} />;
    default:
      return null;
  }
};

export const ClutchIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="12" fill="#E2231A" />
    <path
      d="M16.5 15.5c-1.1 1.2-2.7 1.8-4.5 1.8-3.5 0-6.1-2.5-6.1-5.8s2.6-5.8 6.1-5.8c1.8 0 3.4.6 4.5 1.8l-2.2 2.1c-.6-.6-1.3-.9-2.3-.9-1.9 0-3.3 1.3-3.3 2.8s1.4 2.8 3.3 2.8c1 0 1.7-.3 2.3-.9l2.2 2.1z"
      fill="white"
    />
  </svg>
);

export const BBBIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="3" fill="#003087" />
    <text x="3" y="17" fontFamily="Arial" fontWeight="900" fontSize="10" fill="white">BBB</text>
  </svg>
);

export const ConsumerReportsIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="3" fill="#C8102E" />
    <path d="M12 5a7 7 0 0 0-7 7 7 7 0 0 0 7 7 7 7 0 0 0 4.95-2.05l-1.41-1.41A5 5 0 0 1 12 17a5 5 0 0 1-5-5 5 5 0 0 1 5-5 5 5 0 0 1 3.54 1.46l1.41-1.41A7 7 0 0 0 12 5z" fill="white"/>
    <circle cx="12" cy="12" r="2" fill="white"/>
  </svg>
);

export const G2Icon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="4" fill="#FF492C" />
    <text x="4" y="17" fontFamily="Arial" fontWeight="900" fontSize="13" fill="white">G2</text>
  </svg>
);

export const CapterraIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="4" fill="#055AEF" />
    {/* Stylized C */}
    <path d="M15 9.5a5 5 0 1 0 0 5M15 9.5H9M15 14.5H9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const AngiIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="4" fill="#FF6B35" />
    <text x="3" y="17" fontFamily="Arial" fontWeight="900" fontSize="11" fontStyle="italic" fill="white">Angi</text>
  </svg>
);

export const PayIDIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#002B3D" />
    <circle cx="12" cy="12" r="7" stroke="#00D2B4" strokeWidth="2" />
    <text x="7.5" y="15.5" fontFamily="Arial" fontWeight="900" fontSize="9.5" fill="#FFFFFF">P</text>
  </svg>
);

export const AfterpayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#B2FCE4" />
    <path d="M16.5 8.2L13.2 6.3a1.5 1.5 0 00-2.2 1.3v.8l-1.5-.9a1.5 1.5 0 00-2.2 1.3v6.4a1.5 1.5 0 002.2 1.3l3.3-1.9v.8a1.5 1.5 0 002.2 1.3l3.3-1.9a1.5 1.5 0 000-2.6l-1.8-1V8.2z" fill="#000000" />
  </svg>
);

export const ZipIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1A085D" />
    <rect x="4.5" y="7" width="15" height="10" rx="2" fill="#AA8FFF" />
    <text x="6.5" y="15" fontFamily="Arial" fontWeight="900" fontSize="8" fill="#1A085D">zip</text>
  </svg>
);

export const OskoIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF5A00" />
    <circle cx="12" cy="12" r="5.5" stroke="#FFFFFF" strokeWidth="2.4" />
  </svg>
);

export const BPAYIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#003366" />
    <rect x="4" y="4" width="16" height="16" rx="3" stroke="#00AEEF" strokeWidth="1.8" />
    <text x="8" y="16" fontFamily="Arial" fontWeight="900" fontSize="11" fill="#FFFFFF">B</text>
  </svg>
);

export const BeemIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#512DA8" />
    <circle cx="15" cy="9" r="3" fill="#00E5FF" />
    <path d="M6 16c1.5-2.5 4-4 7-4s4.5 1.2 5 4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const AlipayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1677FF" />
    <text x="6.5" y="16.5" fontFamily="sans-serif" fontWeight="900" fontSize="12" fill="#FFFFFF">支</text>
  </svg>
);

export const WeChatPayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#07C160" />
    <path d="M7.5 12.5l3 3 6-6.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UnionPayIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#00447C" />
    <path d="M5 17L7.5 7h4.2L9.2 17H5z" fill="#E21836" />
    <path d="M10.2 17L12.7 7h4.2l-2.5 10h-4.2z" fill="#007B85" />
    <path d="M15.4 17L17.9 7H20l-2.5 10h-2.1z" fill="#FFFFFF" opacity="0.9" />
  </svg>
);

export const ProductReviewIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF4F00" />
    <path d="M12 6l1.7 3.5 3.8.5-2.7 2.7.6 3.8L12 14.7l-3.4 1.8.6-3.8L6.5 10l3.8-.5L12 6z" fill="#FFFFFF" />
  </svg>
);

export const HipagesIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1B2A4A" />
    <path d="M7 17V7h3v4h4V7h3v10h-3v-3.5h-4V17H7z" fill="#FF5A5F" />
  </svg>
);

export const AirtaskerIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#008FB4" />
    <path d="M12 6l5 12h-2.6l-1-2.5H10.6L9.6 18H7L12 6zm0 4.5l-1.1 3h2.2L12 10.5z" fill="#FFFFFF" />
  </svg>
);

export const OneflareIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#10B981" />
    <circle cx="12" cy="12" r="5" stroke="#FFFFFF" strokeWidth="2.5" />
  </svg>
);

export const WordOfMouthIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#E65100" />
    <path d="M6 8h12v7H10l-4 3V8z" fill="#FFFFFF" />
  </svg>
);

export const DianpingIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF6633" />
    <text x="6.5" y="16.5" fontFamily="sans-serif" fontWeight="900" fontSize="11.5" fill="#FFFFFF">评</text>
  </svg>
);

export const TripcomIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#287DFA" />
    <path d="M5 13c3-4 9-5 14-2-2.5 2-6 3.5-9.5 3.5L5 13z" fill="#FFB400" />
  </svg>
);

export const XiaohongshuIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF2442" />
    <text x="4.5" y="15.5" fontFamily="Arial" fontWeight="900" fontSize="8.5" fill="#FFFFFF">RED</text>
  </svg>
);

export const TaobaoIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF5000" />
    <text x="6.5" y="16.5" fontFamily="sans-serif" fontWeight="900" fontSize="11.5" fill="#FFFFFF">淘</text>
  </svg>
);

export const JDIcon = ({ size = 20, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#E1251B" />
    <text x="5.5" y="16" fontFamily="Arial" fontWeight="900" fontSize="10.5" fill="#FFFFFF">JD</text>
  </svg>
);

