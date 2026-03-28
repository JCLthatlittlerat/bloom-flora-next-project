"use client";
import Link from "next/link";
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav
      className="flex justify-between items-center py-6 border-b-2 border-gray-500 relative mx-10"
      onMouseOver={() => {
        if (isMenuOpen === true) {
          setIsMenuOpen(!isMenuOpen);
        }
      }}
    >
      <Link href="/" className="text-2xl font-semibold">
        Our Blooms®
      </Link>
      <div className=" hidden sm:flex gap-2 text-lg ">
        <Link href="/gallery">Gallery</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
      {/* Hamburger Menu */}
      <GiHamburgerMenu
        className="sm:hidden text-4xl"
        onClick={() => {
          setIsMenuOpen(!isMenuOpen);
        }}
      />
      {isMenuOpen ? (
        <div className="absolute top-16 right-8 bg-white shadow-lg p-4 rounded-md">
          <Link href="/gallery" className="block py-2 text-black">
            Gallery
          </Link>
          <Link href="/about" className="block py-2 text-black">
            About
          </Link>
          <Link href="/contact" className="block py-2 text-black">
            Contact
          </Link>
        </div>
      ) : null}
    </nav>
  );
}
