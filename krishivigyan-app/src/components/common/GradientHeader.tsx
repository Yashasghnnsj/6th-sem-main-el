export function GradientHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`gradient-primary pt-12 pb-16 px-5 rounded-b-[40px] ${className}`}>{children}</div>;
}
