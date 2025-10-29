import { Product } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
  isLoading?: boolean;
}

export const ProductCard = ({ product, onAddToCart, isLoading }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden group">
      <div className="aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
        </div>
        <Button
          onClick={() => onAddToCart(product.id)}
          disabled={isLoading}
          className="w-full"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};
