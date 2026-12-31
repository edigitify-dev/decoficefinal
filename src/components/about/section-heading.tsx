import type { ReactNode } from "react";

export function AboutSectionHeading({
  id,
  children,
  description,
  stacked = false,
}: {
  id: string;
  children: ReactNode;
  description?: string;
  stacked?: boolean;
}) {
  return (
    <div
      className={`grid items-start ${stacked ? "gap-5" : "gap-6 md:grid-cols-[1.28fr_1fr] md:gap-[8.333333vw]"}`}
    >
      <h2
        id={id}
        className="font-sora text-[clamp(30px,8.2vw,44px)] leading-[1.25] font-bold tracking-[-0.02em] md:text-[clamp(36px,4.444444vw,85px)]"
      >
        {children}
      </h2>
      {description && (
        <p className="text-base leading-[1.2] md:text-[clamp(12px,1.458333vw,28px)]">
          {description}
        </p>
      )}
    </div>
  );
}
