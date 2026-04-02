import { site } from "@/content/site";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl text-[#1F3A5F] sm:text-4xl">
          Services built around real-life pet care.
        </h2>
        <p className="mt-4 text-slate-600">
          Clear, simple service categories help visitors understand what you offer without digging.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {site.services.map((service) => (
          <article key={service.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
            <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}