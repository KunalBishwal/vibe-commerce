const API_BASE_URL = "/api";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  name: string;
  price: number;
  image: string;
}

export interface CheckoutData {
  name: string;
  email: string;
}

export interface OrderReceipt {
  orderId: string;
  total: number;
  timestamp: string;
  items: CartItem[];
}

export const api = {
  async getProducts(): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) throw new Error("Failed to fetch products");
    return response.json();
  },

  async addToCart(productId: number, quantity: number = 1): Promise<CartItem> {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });
    if (!response.ok) throw new Error("Failed to add to cart");
    return response.json();
  },

  async getCart(): Promise<CartItem[]> {
    const response = await fetch(`${API_BASE_URL}/cart`);
    if (!response.ok) throw new Error("Failed to fetch cart");
    const data = await response.json();
    
    return Array.isArray(data) ? data : data.items || [];
  },

  async updateCartItem(productId: number, quantity: number): Promise<CartItem> {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });
    if (!response.ok) throw new Error("Failed to update cart");
    return response.json();
  },

  async removeFromCart(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/cart/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to remove from cart");
  },

  async checkout(data: CheckoutData): Promise<OrderReceipt> {
    const response = await fetch(`${API_BASE_URL}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to process checkout");
    return response.json();
  },
};
