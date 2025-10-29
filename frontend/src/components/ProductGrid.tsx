import { Product } from "@/lib/api";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onAddToCart: (productId: number) => void;
  loadingProductId?: number;
}

export const ProductGrid = ({ products, onAddToCart, loadingProductId }: ProductGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          isLoading={loadingProductId === product.id}
        />
      ))}
    </div>
  );
};
