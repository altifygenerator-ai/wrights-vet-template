import { site } from "@/content/site";

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3 lg:px-8">
        {site.highlights.map((item) => (
          <div key={item} className="rounded-2xl bg-[#F5F9FA] px-5 py-4 text-center font-medium text-slate-700">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}