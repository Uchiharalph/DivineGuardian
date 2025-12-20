import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="border-b bg-black/80 backdrop-blur">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/Logo.png"
            alt="DivineGuardian"
            width={40}
            height={40}
          />
          <span className="font-semibold text-lg tracking-wide">
            DivineGuardian
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/" className="hover:text-gray-500">
            Home
          </Link>
          <Link href="/about" className="hover:text-gray-500">
            About
          </Link>
          <Link href="/ContactUs" className="hover:text-gray-500">
            Contact Us
          </Link>
        </div>
      </nav>
    </header>
  );
}
