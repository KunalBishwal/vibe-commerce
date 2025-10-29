import { OrderReceipt } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface ReceiptProps {
  receipt: OrderReceipt;
  onContinue: () => void;
}

export const Receipt = ({ receipt, onContinue }: ReceiptProps) => {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <CheckCircle2 className="h-20 w-20 mx-auto text-green-600" />
          <h1 className="text-4xl font-bold">Order Complete!</h1>
          <p className="text-muted-foreground">Thank you for your purchase</p>
        </div>

        <Card className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-mono font-semibold">{receipt.orderId}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Date</span>
              <span className="font-semibold">
                {new Date(receipt.timestamp).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">Items</span>
              <span className="font-semibold">{receipt.items.length}</span>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="font-semibold text-lg">Order Summary</h3>
            {receipt.items.map((item) => (
              <div key={item.id} className="flex justify-between py-2">
                <div className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg bg-secondary"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t space-y-4">
            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span>${receipt.total.toFixed(2)}</span>
            </div>
            <Button onClick={onContinue} size="lg" className="w-full">
              Continue Shopping
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
