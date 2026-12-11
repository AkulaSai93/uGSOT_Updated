import Image from "next/image";

/**
 * The uGNET hero's product showcase: the real assessment portal's dashboard
 * in a browser window. The screen is a screenshot of the live portal
 * (public/images/ugnet-portal, captured at 1440×900 @2x from its sample
 * data, with a generic student name).
 */
export function PortalShowcase() {
  return (
    <div className="overflow-hidden rounded-[10px] border border-white/[0.12] bg-[#111113] shadow-[0_40px_120px_-40px_rgba(231,0,11,0.45)]">
      {/* the window's bar */}
      <div
        aria-hidden
        className="flex gap-1.5 border-b border-white/[0.08] px-4 py-3.5"
      >
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>

      {/* the screen */}
      <div className="relative aspect-[16/10] bg-white">
        <Image
          src="/images/ugnet-portal/dashboard.webp"
          alt="uGNET portal dashboard: progress, today's goal, accuracy, study plan, schedule and the next open test"
          fill
          sizes="(min-width: 1080px) 1080px, 100vw"
          priority
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
