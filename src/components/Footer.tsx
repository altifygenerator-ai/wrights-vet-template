import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-3">
        
        {/* BRAND */}
        <div>
          <h4 className="text-lg font-semibold text-[#1F3A5F]">
            {site.name}
          </h4>

          <p className="mt-3 text-sm text-slate-600">
            Trusted local veterinary care with a focus on compassion,
            reliability, and clear communication.
          </p>
        </div>

        {/* NAV */}
        <div>
          <h4 className="text-sm font-semibold uppercase text-slate-500">
            Navigation
          </h4>

          <div className="mt-3 space-y-2 text-sm">
            <Link href="#services" className="block hover:text-[#1F3A5F]">
              Services
            </Link>
            <Link href="#about" className="block hover:text-[#1F3A5F]">
              About
            </Link>
            <Link href="#contact" className="block hover:text-[#1F3A5F]">
              Contact
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-sm font-semibold uppercase text-slate-500">
            Contact
          </h4>

          <p className="mt-3 text-sm text-slate-600">{site.phone}</p>
          <p className="text-sm text-slate-600">{site.email}</p>

          <p className="mt-2 text-sm text-slate-600">
            {site.addressLine1}
          </p>
          <p className="text-sm text-slate-600">
            {site.addressLine2}
          </p>
        </div>

      </div>

      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}