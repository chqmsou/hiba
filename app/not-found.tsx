import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-terminal text-xs uppercase tracking-[0.4em] text-bloodrose/70">
        Corrupted entry
      </p>
      <h1 className="mt-4 font-display text-2xl text-bone sm:text-3xl">
        This page of the archive was never recovered.
      </h1>
      <Link
        href="/"
        className="mt-10 rounded-sm border border-bloodrose/50 px-8 py-3 font-terminal text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-bloodrose/20"
      >
        Return to the archive
      </Link>
    </main>
  );
}
