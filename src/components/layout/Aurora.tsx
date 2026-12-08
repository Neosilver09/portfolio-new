/**
 * Fixed background: a soft daylight from the top left and a faint cool shade
 * on the right, so the glass has something to refract. Neutral, static.
 * Radial gradients instead of blur filters: cheaper on phones.
 */
export function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-[18vmax] -left-[12vmax] size-[52vmax] rounded-full md:size-[46vmax]"
        style={{ background: "radial-gradient(closest-side, rgb(255 255 255 / 0.95), rgb(255 255 255 / 0) 100%)" }}
      />
      <div
        className="absolute top-[8vmax] -right-[16vmax] size-[50vmax] rounded-full md:size-[44vmax]"
        style={{ background: "radial-gradient(closest-side, rgb(110 120 140 / 0.07), rgb(110 120 140 / 0) 100%)" }}
      />
    </div>
  );
}
