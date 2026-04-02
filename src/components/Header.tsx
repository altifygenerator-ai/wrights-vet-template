import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="#top" className="flex items-center gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200">
            <Image
              src="/vetlogo.png"
              alt={`${site.name} logo`}
              fill
              className="object-auto p-1"
              priority
            />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#1F3A5F]">
              {site.name}
            </p>
            <p className="text-xs text-slate-500">Veterinary care</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#services" className="text-sm font-medium text-slate-600 hover:text-[#1F3A5F]">
            Services
          </a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-[#1F3A5F]">
            About
          </a>
          <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-[#1F3A5F]">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${site.phone.replace(/[^\d]/g, "")}`}
            className="rounded-full border border-[#1F3A5F] px-4 py-2 text-sm font-semibold text-[#1F3A5F] transition hover:bg-[#1F3A5F] hover:text-white"
          >
            Call
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#6FA8A6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            Book
          </a>
        </div>
      </div>
    </header>
  );
}