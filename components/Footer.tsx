import React from "react";
import Image from "next/image";
import { Caprasimo } from "next/font/google";

const caprasimo = Caprasimo({
  variable: "--font-caprasimo",
  subsets: ["latin"],
  weight: "400",
});

function Footer() {
  return (
    <div>
      <footer className="relative max-w-6xl mx-auto mt-8">
        <Image
          src={"/footer-Image.jpg"}
          alt="footer image"
          width={1150}
          height={580}
          style={{
            borderTopLeftRadius: "20px",
            borderTopRightRadius: "20px",
            objectFit: "cover",
          }}
        />
        <div className="absolute bottom-10 flex justify-between w-full px-10 text-gray-50 text-2xl">
          <p>Miami, FL</p>
          <p className={` text-9xl font-extrabold ${caprasimo.className} `}>
            OB.
          </p>
          <p>contact</p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
