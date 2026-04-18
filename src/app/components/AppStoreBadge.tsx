const APP_STORE_URL =
  "https://apps.apple.com/us/app/mindtific-parenting-os/id6761089282";

export const APP_STORE_QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(APP_STORE_URL)}&bgcolor=ffffff&color=000000&qzone=2`;

interface AppStoreBadgeProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AppStoreBadge({ size = "md", className = "" }: AppStoreBadgeProps) {
  const sizes = {
    sm: { outer: "px-4 py-2.5", icon: "w-6 h-6", small: "text-[9px]", large: "text-sm" },
    md: { outer: "px-5 py-3", icon: "w-7 h-7", small: "text-[10px]", large: "text-base" },
    lg: { outer: "px-6 py-4", icon: "w-8 h-8", small: "text-xs", large: "text-xl" },
  };
  const s = sizes[size];

  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 bg-black text-white ${s.outer} rounded-xl hover:bg-neutral-800 active:bg-neutral-700 transition-colors ${className}`}
      aria-label="Download Mindtific on the App Store"
    >
      {/* Apple logo */}
      <svg viewBox="0 0 24 24" className={`${s.icon} flex-shrink-0`} fill="white">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
      <div className="text-left">
        <div className={`${s.small} leading-none mb-0.5 opacity-80 font-normal`}>
          Download on the
        </div>
        <div className={`${s.large} font-semibold leading-none`}>App Store</div>
      </div>
    </a>
  );
}
