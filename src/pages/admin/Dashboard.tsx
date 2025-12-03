import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Package, DollarSign, ShoppingBag, TrendingUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/lib/utils";

export default function Dashboard() {
  // Fetch statistics
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [productsRes, ordersRes] = await Promise.all([
        supabase.from("products").select("id, price", { count: "exact" }),
        supabase.from("orders").select("total", { count: "exact" }),
      ]);

      const totalRevenue =
        ordersRes.data?.reduce((sum, order) => sum + Number(order.total), 0) ||
        0;

      return {
        totalProducts: productsRes.count || 0,
        totalOrders: ordersRes.count || 0,
        totalRevenue,
      };
    },
  });

  // Fetch recent orders
  const { data: recentOrders = [] } = useQuery({
    queryKey: ["recent-orders"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("id, total, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) throw error;
      return data;
    },
  });

  const statCards = [
    {
      title: "Total Products",
      value: stats?.totalProducts || 0,
      icon: Package,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders || 0,
      icon: ShoppingBag,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Revenue",
      value: formatPrice(stats?.totalRevenue || 0),
      icon: DollarSign,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Avg Order Value",
      value: formatPrice(
        stats?.totalOrders ? stats.totalRevenue / stats.totalOrders : 0
      ),
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow bg-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Admin Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your clinic's e-commerce platform
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="text-sm text-muted-foreground mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Link
              to="/admin/products"
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 transform duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-primary/10 rounded-xl">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    Manage Products
                  </h3>
                  <p className="text-muted-foreground">
                    Add, edit, or remove products from your store
                  </p>
                </div>
              </div>
            </Link>

            <div className="bg-white rounded-2xl p-8 shadow-lg opacity-50 cursor-not-allowed">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-beige-200 rounded-xl">
                  <ShoppingBag className="h-8 w-8 text-beige-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    Manage Testimonials
                  </h3>
                  <p className="text-muted-foreground">Coming soon...</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Recent Orders
            </h2>

            {recentOrders.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No orders yet
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-beige-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                        Order ID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                        Status
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-b border-beige-100 hover:bg-beige-50"
                      >
                        <td className="py-4 px-4">
                          <span className="font-mono text-sm">
                            {order.id.slice(0, 8)}...
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold capitalize">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right font-semibold text-primary">
                          {formatPrice(order.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
