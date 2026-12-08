/** Gentle fade / blur-in on each navigation (CSS only; no JS needed). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
