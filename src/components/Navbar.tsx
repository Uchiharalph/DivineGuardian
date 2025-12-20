import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative border-b bg-black/80 backdrop-blur">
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

        {/* Desktop Navigation */}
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} absolute top-full left-0 w-full bg-black/80 backdrop-blur border-t z-50`}>
        <div className="px-6 py-4 flex flex-col gap-4 text-sm">
          <Link href="/" className="hover:text-gray-500" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/about" className="hover:text-gray-500" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/ContactUs" className="hover:text-gray-500" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
