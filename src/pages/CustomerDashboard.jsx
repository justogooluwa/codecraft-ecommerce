
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  User,
  ShoppingBag,
  ArrowRight,
  Truck,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const CustomerDashboard = () => {
  const { user } = useAuth();

  const orders = useMemo(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("codecraft-orders") || "[]"
      );

      return savedOrders
        .filter(
          (order) =>
            order.customer?.email?.toLowerCase() ===
            user?.email?.toLowerCase()
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );
    } catch {
      return [];
    }
  }, [user?.email]);

  const getStatus = (order) =>
    String(order.orderStatus || "Pending")
      .replaceAll("_", " ")
      .toLowerCase();

  const pendingOrders = orders.filter(
    (order) => getStatus(order) === "pending"
  );

  const completedOrders = orders.filter(
    (order) =>
      ["completed", "delivered"].includes(getStatus(order))
  );

  const cancelledOrders = orders.filter(
    (order) => getStatus(order) === "cancelled"
  );

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: Package,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Pending Orders",
      value: pendingOrders.length,
      icon: Clock,
      color: "text-yellow-600",
      background: "bg-yellow-50",
    },
    {
      title: "Completed Orders",
      value: completedOrders.length,
      icon: CheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Cancelled Orders",
      value: cancelledOrders.length,
      icon: XCircle,
      color: "text-red-600",
      background: "bg-red-50",
    },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Welcome */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              CUSTOMER ACCOUNT
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Welcome back, {user?.fullName?.split(" ")[0] || "Customer"}!
            </h1>

            <p className="mt-2 text-gray-600">
              Manage your purchases and track your orders.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <ShoppingBag size={18} />
            Start Shopping
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {stat.title}
                    </p>

                    <p className="mt-2 text-3xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.background}`}>
                    <Icon size={25} className={stat.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Links */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          <Link
            to="/account/profile"
            className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
          >
            <User size={25} className="text-blue-600" />

            <h2 className="mt-4 font-bold text-gray-900">
              My Profile
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View and manage your personal information.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              View Profile <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            to="/account/orders"
            className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
          >
            <Package size={25} className="text-blue-600" />

            <h2 className="mt-4 font-bold text-gray-900">
              Order History
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View all your previous purchases.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              View Orders <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            to="/products"
            className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
          >
            <ShoppingBag size={25} className="text-blue-600" />

            <h2 className="mt-4 font-bold text-gray-900">
              Browse Products
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Discover more electronics and gadgets.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              Explore Store <ArrowRight size={16} />
            </span>
          </Link>
        </div>

        {/* Recent Orders */}
        <section className="rounded-xl border border-gray-200 bg-white">
          <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Orders
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your latest purchases.
              </p>
            </div>

            <Link
              to="/account/orders"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Orders <ArrowRight size={16} />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <ShoppingBag
                size={45}
                className="mx-auto mb-4 text-gray-300"
              />

              <h3 className="font-semibold text-gray-900">
                No purchases yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Your orders will appear here once you make a purchase.
              </p>

              <Link
                to="/products"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Browse Products <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {order.orderNumber}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      <CalendarDays
                        size={14}
                        className="mr-1 inline"
                      />
                      {formatDate(order.createdAt)}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      {order.items?.length || 0} product(s)
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">
                      {formatCurrency(order.total)}
                    </p>

                    <p className="mt-1 text-sm capitalize text-gray-500">
                      {getStatus(order)}
                    </p>
                  </div>

                  <Link
                    to={`/account/orders/${encodeURIComponent(order.orderNumber)}/track`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
                  >
                    <Truck size={16} />
                    Track Order
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default CustomerDashboard;
