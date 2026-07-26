export function Scanlines() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[55] opacity-[0.16] animate-scandrift"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.55) 0px, rgba(0,0,0,0.55) 1px, transparent 2px, transparent 3px)",
          backgroundSize: "100% 3px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[56]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </>
  );
}
