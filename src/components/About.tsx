import { site } from "@/content/site";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 lg:grid-cols-2 lg:p-10">
        
        {/* LEFT SIDE */}
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl text-[#1F3A5F] sm:text-4xl">
            Local care you can trust.
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            We are a small animal practice offering in-house labs, surgery,
            dentistry, and reproduction services. Our focus is simple —
            reliable care, clear communication, and treating your pets like family.
          </p>

          <div className="mt-6 space-y-3">
            {site.reasons.map((reason) => (
              <div key={reason} className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#6FA8A6]" />
                <p className="text-slate-700">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE INFO BOX */}
        <div className="rounded-[1.75rem] bg-[#F5F9FA] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-500">Phone</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">
                {site.phone}
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 min-w-0">
              <p className="text-sm text-slate-500">Email</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 break-words">
  {site.email}
</p>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:col-span-2">
              <p className="text-sm text-slate-500">Appointments</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">
                Appointments required
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}