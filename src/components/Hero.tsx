import Image from "next/image";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-[#1F3A5F]/10 px-4 py-2 text-sm font-semibold text-[#1F3A5F]">
            Local veterinary care in Glenwood, Arkansas
          </span>

          <h1 className="mt-5 font-[family-name:var(--font-heading)] text-4xl leading-tight text-[#1F3A5F] sm:text-5xl lg:text-6xl">
            Compassionate care for the pets that matter most.
          </h1>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            {site.tagline} In-house labs, surgery, dentistry, reproduction services, and same-day EIA testing.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-[#1F3A5F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Book Appointment
            </a>
            <a
              href={`tel:${site.phone.replace(/[^\d]/g, "")}`}
              className="rounded-full bg-[#6FA8A6] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Call Now
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#1F3A5F] hover:text-[#1F3A5F]"
            >
              Email
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {site.highlights.map((item) => (
              <div key={item} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm font-medium text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200">
          <div className="relative aspect-[4/5] w-full">
            <Image
              src="/girlndogvet.webp"
              alt="Veterinary care"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}