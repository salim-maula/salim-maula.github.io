import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-editor p-8 font-mono text-[13px] text-text">
      <div>
        <p className="text-red">E/Router: 404 — no file at this route</p>
        <p className="mt-2 text-text-2">{"// The project root is at /"}</p>
        <Link href="/" className="mt-4 inline-block rounded-[4px] border border-border-strong px-3 py-1.5 text-text-bright hover:bg-hover">
          Open mobile-portfolio
        </Link>
      </div>
    </main>
  );
}
