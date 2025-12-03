import { useQuery } from "@tanstack/react-query";
import { Package, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { Order } from "@/types";
import { formatPrice, formatDate } from "@/lib/utils";

interface OrderWithItems extends Order {
  order_items: Array<{
    id: string;
    quantity: number;
    price: number;
    product_id: string;
  }>;
}

export default function OrderHistory() {
  const { user } = useAuth();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from("orders")
        .select(
          `
          *,
          order_items (
            id,
            quantity,
            price,
            product_id
          )
        `
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as OrderWithItems[];
    },
    enabled: !!user,
  });

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      processing: "bg-blue-100 text-blue-800",
      shipped: "bg-purple-100 text-purple-800",
      delivered: "bg-green-100 text-green-800",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const toggleOrder = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading orders...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow bg-beige-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Order History
            </h1>
            <p className="text-lg text-muted-foreground">
              Track and manage your orders
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
              <Package className="h-16 w-16 text-beige-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                No orders yet
              </h2>
              <p className="text-muted-foreground mb-6">
                Start shopping to place your first order
              </p>
              <a
                href="/shop"
                className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                Browse Products
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  {/* Order Header */}
                  <button
                    onClick={() => toggleOrder(order.id)}
                    className="w-full p-6 flex items-center justify-between hover:bg-beige-50 transition-colors"
                  >
                    <div className="flex-1 text-left">
                      <div className="flex items-center space-x-4 mb-2">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(order.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Order ID:{" "}
                        <span className="font-mono">
                          {order.id.slice(0, 8)}...
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total</p>
                        <p className="text-xl font-bold text-primary">
                          {formatPrice(order.total)}
                        </p>
                      </div>
                      {expandedOrder === order.id ? (
                        <ChevronUp className="h-6 w-6 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {/* Order Details (Expanded) */}
                  {expandedOrder === order.id && (
                    <div className="border-t border-beige-200 p-6 space-y-6">
                      {/* Shipping Address */}
                      <div>
                        <h3 className="font-semibold text-foreground mb-3">
                          Shipping Address
                        </h3>
                        <div className="text-sm text-muted-foreground">
                          <p className="font-medium text-foreground">
                            {order.shipping_address.full_name}
                          </p>
                          <p>{order.shipping_address.address}</p>
                          <p>
                            {order.shipping_address.city},{" "}
                            {order.shipping_address.postal_code}
                          </p>
                          <p>{order.shipping_address.phone}</p>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div>
                        <h3 className="font-semibold text-foreground mb-3">
                          Items ({order.order_items.length})
                        </h3>
                        <div className="space-y-3">
                          {order.order_items.map((item) => (
                            <div
                              key={item.id}
                              className="flex justify-between items-center text-sm"
                            >
                              <div>
                                <p className="font-medium text-foreground">
                                  Product ID: {item.product_id.slice(0, 8)}...
                                </p>
                                <p className="text-muted-foreground">
                                  Quantity: {item.quantity}
                                </p>
                              </div>
                              <p className="font-semibold text-primary">
                                {formatPrice(item.price * item.quantity)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Payment Info */}
                      <div className="pt-4 border-t border-beige-200">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">
                            Subtotal
                          </span>
                          <span>{formatPrice(order.total)}</span>
                        </div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">
                            Shipping
                          </span>
                          <span>Free</span>
                        </div>
                        <div className="flex justify-between font-bold text-foreground pt-2 border-t border-beige-200">
                          <span>Total</span>
                          <span className="text-primary">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Payment: Cash on Delivery
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
