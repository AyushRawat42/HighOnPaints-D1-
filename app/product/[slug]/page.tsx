import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductBySlug, PRODUCTS } from '@/lib/catalog';
import { ProductDetailView } from '@/components/ProductDetailView';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Piece Not Found — High on Paints' };
  }
  return {
    title: `${product.title} — High on Paints`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) =>
      a.category === product.category
        ? -1
        : b.category === product.category
          ? 1
          : 0
    )
    .slice(0, 3);

  return (
    <ProductDetailView
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
