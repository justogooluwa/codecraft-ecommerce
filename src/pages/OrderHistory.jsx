
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  CalendarDays,
  ArrowRight,
  ShoppingBag,
  Search,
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

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-700",
  "in progress": "bg-blue-100 text-blue-700",
  processing: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  shipped: "bg-purple-100 text-purple-700",
};

const paymentStyles = {
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  "partially paid": "bg-blue-100 text-blue-700",
  refunded: "bg-gray-100 text-gray-700",
};

const OrderHistory = () => {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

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

  const filters = [
    "All",
    "Pending",
    "In Progress",
    "Completed",
    "Cancelled",
  ];

  const filteredOrders = orders.filter((order) => {
    const status = String(order.orderStatus || "Pending")
      .replaceAll("_", " ")
      .toLowerCase();

    const matchesFilter =
      activeFilter === "All" ||
      status === activeFilter.toLowerCase();

    const matchesSearch =
      order.orderNumber
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      order.items?.some((item) =>
        item.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            MY ACCOUNT
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            My Orders
          </h1>
          <p className="mt-2 text-gray-600">
            Track and manage your CodeCraft purchases.
          </p>
        </div>

        {/* Order Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {orders.length}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Pending Orders</p>
            <p className="mt-2 text-3xl font-bold text-yellow-600">
              {
                orders.filter(
                  (order) =>
                    String(order.orderStatus || "Pending")
                      .toLowerCase() === "pending"
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Completed Orders</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {
                orders.filter(
                  (order) =>
                    String(order.orderStatus || "")
                      .toLowerCase() === "completed"
                ).length
              }
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    activeFilter === filter
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search orders or products"
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Orders */}
        {filteredOrders.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <ShoppingBag
              size={52}
              className="mx-auto mb-4 text-gray-300"
            />

            <h2 className="text-xl font-bold text-gray-900">
              {orders.length === 0
                ? "No orders yet"
                : "No matching orders"}
            </h2>

            <p className="mt-2 text-gray-500">
              {orders.length === 0
                ? "Your purchases will appear here when you place an order."
                : "Try another filter or search term."}
            </p>

            {orders.length === 0 && (
              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Start Shopping
                <ArrowRight size={18} />
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            {filteredOrders.map((order) => {
              const orderStatus = String(
                order.orderStatus || "Pending"
              ).replaceAll("_", " ");

              const paymentStatus = String(
                order.paymentStatus || "Pending"
              ).replaceAll("_", " ");

              const orderStatusClass =
                statusStyles[orderStatus.toLowerCase()] ||
                "bg-gray-100 text-gray-700";

              const paymentStatusClass =
                paymentStyles[paymentStatus.toLowerCase()] ||
                "bg-gray-100 text-gray-700";

              return (
                <div
                  key={order.orderNumber}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                >
                  <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs text-gray-500">
                        ORDER NUMBER
                      </p>
                      <p className="mt-1 font-bold text-gray-900">
                        {order.orderNumber}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${orderStatusClass}`}>
                        {orderStatus}
                      </span>

                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${paymentStatusClass}`}>
                        {paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-5 flex flex-wrap items-center gap-5 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {formatDate(order.createdAt)}
                      </span>

                      <span className="flex items-center gap-2">
                        <Package size={16} />
                        {order.items?.length || 0} product(s)
                      </span>
                    </div>

                    <div className="space-y-3">
                      {order.items?.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4"
                        >
                          <div>
                            <p className="font-medium text-gray-900">
                              {item.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              Quantity: {item.quantity}
                            </p>
                          </div>

                          <p className="whitespace-nowrap text-sm font-semibold text-gray-900">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-col gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-gray-500">
                          Order Total
                        </p>
                        <p className="text-xl font-bold text-gray-900">
                          {formatCurrency(order.total)}
                        </p>
                      </div>

                      <Link
                        to={`/order-confirmation/${encodeURIComponent(order.orderNumber)}`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-5 py-2.5 font-semibold text-blue-600 hover:bg-blue-50"
                      >
                        View Order Details
                        <ArrowRight size={17} />
                      </Link>

                      <Link
                        to={`/account/orders/${encodeURIComponent(order.orderNumber)}/track`}
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
                      >
                        Track Order
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default OrderHistory;
