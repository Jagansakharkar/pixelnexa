import Link from "next/link";

export const Navbar = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="font-semibold">
        PixelNexa
      </Link>

      <nav className="flex items-center gap-6">
        <Link href="/features">Features</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/api">API</Link>
        <Link href="/get-started" className="rounded-md bg-black px-4 py-2 text-white">
          Get Started
        </Link>
      </nav>
    </header>
  );
};