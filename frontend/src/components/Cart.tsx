import { CartItem } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
  onClose: () => void;
}

export const Cart = ({ items, onUpdateQuantity, onRemove, onCheckout, onClose }: CartProps) => {
  const safeItems = Array.isArray(items) ? items : [];
  const total = safeItems.reduce((sum, item) => sum + item.price * (item.quantity || 0), 0);

  if (safeItems.length === 0) {
    return (
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-card shadow-2xl border-l z-50 flex flex-col">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-2xl font-bold">Cart</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex-1 flex items-center justify-center p-8 text-center">
          <div className="space-y-4">
            <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">Your cart is empty</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-card shadow-2xl border-l z-50 flex flex-col">
      <div className="p-6 border-b flex items-center justify-between">
        <h2 className="text-2xl font-bold">Cart</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <ScrollArea className="flex-1 p-6">
        <div className="space-y-4">
          {safeItems.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg bg-secondary"
                />
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-sm leading-tight">{item.name}</h3>
                  <p className="font-bold">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onUpdateQuantity(item.productId, Math.max(0, (item.quantity || 0) - 1))}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onUpdateQuantity(item.productId, (item.quantity || 0) + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 ml-auto"
                      onClick={() => onRemove(item.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>

      <div className="p-6 border-t space-y-4">
        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <Button onClick={onCheckout} size="lg" className="w-full">
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};
