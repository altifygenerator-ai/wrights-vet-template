import { site } from "@/content/site";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-2">
        
        {/* LEFT: ACTION BUTTONS */}
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl text-[#1F3A5F] sm:text-4xl">
            Book or Contact Us
          </h2>

          <p className="mt-4 text-slate-600">
            If your pet has a medical issue, please call directly. Do not leave messages on social media.
          </p>

          <div className="mt-8 space-y-4">

            <a
              href={`tel:${site.phone.replace(/[^\\d]/g, "")}`}
              className="block rounded-2xl bg-[#1F3A5F] px-5 py-4 text-center font-semibold text-white hover:opacity-90"
            >
              📞 Call {site.phone}
            </a>

            <a
              href={`mailto:${site.email}`}
              className="block rounded-2xl bg-[#6FA8A6] px-5 py-4 text-center font-semibold text-white hover:opacity-90"
            >
              ✉️ Email Us
            </a>

            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-slate-300 px-5 py-4 text-center font-semibold text-slate-700 hover:border-[#1F3A5F] hover:text-[#1F3A5F]"
            >
              📘 Visit Facebook
            </a>

          </div>
        </div>

        {/* RIGHT: INFO */}
        <div className="rounded-[2rem] bg-[#F5F9FA] p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <h3 className="text-2xl font-semibold text-slate-900">
            Clinic Details
          </h3>

          <div className="mt-6 space-y-4 text-slate-700">
            <p>{site.addressLine1}</p>
            <p>{site.addressLine2}</p>

            <div className="pt-2">
              {site.hours.map((h) => (
                <p key={h}>{h}</p>
              ))}
            </div>

            <p className="font-semibold text-slate-900">
              Appointments Required
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}