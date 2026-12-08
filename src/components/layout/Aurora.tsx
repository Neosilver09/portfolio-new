/**
 * Fixed background: soft gradient blobs, static (no decorative loop).
 * Radial gradients instead of blur filters: cheaper on phones.
 */
export function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-[18vmax] -left-[12vmax] size-[52vmax] rounded-full opacity-70 md:size-[46vmax]"
        style={{ background: "radial-gradient(closest-side, rgb(36 87 214 / 0.16), rgb(36 87 214 / 0) 100%)" }}
      />
      <div
        className="absolute top-[8vmax] -right-[16vmax] size-[50vmax] rounded-full opacity-70 md:size-[44vmax]"
        style={{
          background: "radial-gradient(closest-side, rgb(124 92 255 / 0.14), rgb(124 92 255 / 0) 100%)",
        }}
      />
      <div
        className="absolute -bottom-[20vmax] left-[22vw] hidden size-[46vmax] rounded-full opacity-60 md:block"
        style={{
          background: "radial-gradient(closest-side, rgb(20 184 166 / 0.13), rgb(20 184 166 / 0) 100%)",
        }}
      />
    </div>
  );
}
