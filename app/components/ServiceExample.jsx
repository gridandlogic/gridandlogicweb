import Image from "next/image";

const examples = {
  "catalogue-design": ["lights.webp", "A lighting catalogue organised by product type"],
  "web-development": ["dental-clinic.webp", "A dental clinic homepage with a clear booking link"],
  ecommerce: ["clothing-sample.webp", "A seasonal collection on a clothing storefront"],
  "3d-configurators": ["37-Compare.jpg", "Comparing designs in Grid & Logic Pergola Studio"],
  "school-management-software": ["school-dashboard.png", "Grade 8 attendance with check-in times and absence notes"],
  "product-management-software": ["inventory.png", "Product inventory and stock levels", true],
  "digital-marketing": ["content-calendar.png", "A calendar of scheduled social posts", true],
  branding: ["perfume.webp", "Typography and colour for a fragrance brand"],
  "seo-performance": ["search-report.png", "A dashboard for monitoring search performance", true],
};

export default function ServiceExample({ slug }) {
  if (!examples[slug]) return null;
  const [file, caption, dashboard] = examples[slug];
  return (
    <figure className="min-w-0 self-center">
      <div className="relative overflow-hidden rounded-xl border border-line">
        <Image src={"/samples/" + file} alt={caption} width={1586} height={992}
          sizes="(max-width: 900px) 94vw, 50vw" className="block h-auto w-full" />
        {dashboard && (
          <span aria-hidden="true" className="absolute left-[0.8%] top-[1.65%] aspect-square w-[3%]"
            style={{ background: " #0c0e10 url('/brand-mark.svg') center / 83% auto no-repeat" }} />
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        <span className="text-accent">Example · </span>{caption}
      </figcaption>
    </figure>
  );
}
