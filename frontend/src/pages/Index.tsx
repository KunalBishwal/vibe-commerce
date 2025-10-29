import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, CartItem, OrderReceipt } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { Cart } from "@/components/Cart";
import { Checkout } from "@/components/Checkout";
import { Receipt } from "@/components/Receipt";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Store } from "lucide-react";
import { toast } from "sonner";

type View = "products" | "cart" | "checkout" | "receipt";

const Index = () => {
  const [view, setView] = useState<View>("products");
  const [cartOpen, setCartOpen] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState<OrderReceipt | null>(null);
  const [loadingProductId, setLoadingProductId] = useState<number | undefined>();
  const queryClient = useQueryClient();


  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ["products"],
    queryFn: api.getProducts,
  });


  const { data: cartItems = [] } = useQuery({
    queryKey: ["cart"],
    queryFn: api.getCart,
  });


  const addToCartMutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) =>
      api.addToCart(productId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Added to cart!");
      setLoadingProductId(undefined);
    },
    onError: (error) => {
      console.error(error);
      toast.error("Failed to add to cart");
      setLoadingProductId(undefined);
    },
  });


  const updateCartMutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) =>
      api.updateCartItem(productId, quantity),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: (error) => {
      console.error(error);
      toast.error("Failed to update cart");
    },
  });


  const removeFromCartMutation = useMutation({
    mutationFn: (id: number) => api.removeFromCart(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Removed from cart");
    },
    onError: (error) => {
      console.error(error);
      toast.error("Failed to remove item");
    },
  });


  const checkoutMutation = useMutation({
    mutationFn: ({ name, email }: { name: string; email: string }) => api.checkout({ name, email }),
    onSuccess: (receipt) => {
      setOrderReceipt(receipt);
      setView("receipt");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Order placed successfully!");
    },
    onError: (error) => {
      console.error(error);
      toast.error("Checkout failed. Please try again.");
    },
  });


  const handleAddToCart = (productId: number) => {
    setLoadingProductId(productId);
    addToCartMutation.mutate({ productId, quantity: 1 });
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCartMutation.mutate(productId);
    } else {
      updateCartMutation.mutate({ productId, quantity });
    }
  };

  const handleCheckout = (name: string, email: string) => {
    checkoutMutation.mutate({ name, email });
  };

  const handleContinueShopping = () => {
    setView("products");
    setOrderReceipt(null);
    setCartOpen(false);
  };

  const cartArray = Array.isArray(cartItems) ? cartItems : [];
  const cartItemCount = cartArray.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const cartTotal = cartArray.reduce((sum, item) => sum + item.price * (item.quantity || 0), 0);


  if (view === "checkout") {
    return (
      <Checkout
        onSubmit={handleCheckout}
        onBack={() => setView("products")}
        total={cartTotal}
      />
    );
  }

  if (view === "receipt" && orderReceipt) {
    return <Receipt receipt={orderReceipt} onContinue={handleContinueShopping} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Store className="h-8 w-8" />
            <h1 className="text-2xl font-bold">Store</h1>
          </div>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setCartOpen(true)}
            className="relative"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Cart
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {productsLoading ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No products available</p>
          </div>
        ) : (
          <ProductGrid
            products={products}
            onAddToCart={handleAddToCart}
            loadingProductId={loadingProductId}
          />
        )}
      </main>

      {cartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setCartOpen(false)}
          />
          <Cart
            items={cartArray}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={(id) => removeFromCartMutation.mutate(id)}
            onCheckout={() => {
              setCartOpen(false);
              setView("checkout");
            }}
            onClose={() => setCartOpen(false)}
          />
        </>
      )}
    </div>
  );
};

export default Index;
