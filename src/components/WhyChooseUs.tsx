import { site } from "@/content/site";

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* LEFT SIDE */}
        <div className="rounded-[2rem] bg-[#1F3A5F] p-8 text-white shadow-lg sm:p-10">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl">
            Why pet owners choose us
          </h2>

          <div className="mt-8 space-y-4">
            {site.reasons.map((reason) => (
              <div
                key={reason}
                className="rounded-2xl bg-white/10 px-5 py-4"
              >
                <p className="text-white/95">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <h3 className="text-2xl font-semibold text-slate-900">
            What to expect
          </h3>

          <div className="mt-6 space-y-4 text-slate-700">
            <p>Same-day EIA (Coggins) testing available</p>
            <p>In-house labs for faster results</p>
            <p>Appointments required for efficient care</p>
            <p>Call directly for urgent medical concerns</p>
          </div>
        </div>

      </div>
    </section>
  );
}