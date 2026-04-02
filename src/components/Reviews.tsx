import Image from "next/image";

const reviews = [
  "/reviews/review1.png",
  "/reviews/review2.png",
  "/reviews/review3.png",
];

export default function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      
      <div className="max-w-2xl">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl text-[#1F3A5F] sm:text-4xl">
          What pet owners are saying
        </h2>

        <p className="mt-4 text-slate-600">
          Real feedback from local clients.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {reviews.map((src, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-200 bg-white"
          ><div className="absolute top-2 left-2 bg-white/90 text-xs px-2 py-1 rounded">
  Facebook Review
</div>
            <Image
              src={src}
              alt={`Review ${i + 1}`}
              width={400}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}