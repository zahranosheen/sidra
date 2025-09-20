import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Global University",
  description: "Official website of Global University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header / Navbar */}
        <header className="bg-blue-800 text-white px-6 py-4">
          <nav className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Global University</h1>
            <ul className="flex gap-6">
              <li>
                <Link href="/" className="hover:text-yellow-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-300">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-800 text-white text-center py-4">
          <p>© {new Date().getFullYear()} Global University. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
