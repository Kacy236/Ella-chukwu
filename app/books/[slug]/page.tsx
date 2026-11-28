import { notFound } from "next/navigation";
import Image from "next/image";
import { products } from "@/lib/content";

export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <section><div className="wrap two alt">
      {p.image && <Image src={p.image} alt={p.name} width={600} height={750} />}
      <div className="prose">
        <h1 className="h1s">{p.name}</h1>
        <p className="mt">{p.longDescription}</p>
        <h3>Who it’s for</h3><p>{p.audience}</p>
        <h3>What you’ll get</h3><ul className="plain">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
        <p><strong>Format:</strong> {p.format}</p>
        <p><strong>Delivery:</strong> {p.delivery}</p>
        <p className="price">{p.price}</p>
        {/* Replace with the Stripe Checkout / Paystack / Shopify buy link once the payment provider is chosen */}
        <a className="btn solid" href={p.buyUrl}>Buy now</a>
      </div>
    </div></section>
  );
}
