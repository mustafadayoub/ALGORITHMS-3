type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "h-9 w-9 text-base",
  md: "h-11 w-11 text-lg",
  lg: "h-16 w-16 text-2xl",
};

export function CourseLogoMark({ size = "sm" }: { size?: Size }) {
  return (
    <span
      className={`logo-mark relative flex shrink-0 items-center justify-center rounded-xl font-black text-white ${sizes[size]}`}
      aria-hidden
    >
      <span className="logo-mark-ring pointer-events-none absolute inset-0 rounded-xl" />
      <span className="logo-mark-glow pointer-events-none absolute inset-0 rounded-xl" />
      <span className="logo-mark-num relative z-10 leading-none tracking-tight">3</span>
    </span>
  );
}
