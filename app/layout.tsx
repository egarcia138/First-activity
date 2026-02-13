import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-6xl items-center gap-4 p-4 text-sm font-medium">
            <Link href="/">RenewalRadar</Link>
            <Link href="/intake">Intake</Link>
            <Link href="/shopping">Shopping Board</Link>
            <Link href="/renewals">Renewal Radar</Link>
            <Link href="/partners">Partners</Link>
            <Link href="/login" className="ml-auto">Login</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
      </body>
    </html>
  );
}
