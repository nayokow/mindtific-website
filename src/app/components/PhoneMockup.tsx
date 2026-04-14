import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
}

export function PhoneMockup({ src, alt, className = "" }: PhoneMockupProps) {
  return (
    <div
      className={`relative bg-[#2D3436] rounded-[40px] p-2.5 ${className}`}
      style={{ boxShadow: "0 20px 60px rgba(21, 42, 110, 0.12)" }}
    >
      {/* Notch */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#2D3436] rounded-b-2xl z-10" />

      {/* Screen */}
      <div className="relative bg-white rounded-[32px] overflow-hidden" style={{ aspectRatio: "9 / 19.5" }}>
        <ImageWithFallback
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
    </div>
  );
}
