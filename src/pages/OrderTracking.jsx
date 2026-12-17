
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Package,
  CheckCircle,
  Clock,
  Truck,
  Store,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const formatDate = (date) => {
  if (!date) return "Awaiting update";

  return new Date(date).toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const OrderTracking = () => {
  const { orderNumber } = useParams();
  const { user } = useAuth();

  const order = useMemo(() => {
    try {
      const orders = JSON.parse(
        localStorage.getItem("codecraft-orders") || "[]"
      );

      return orders.find(
        (item) =>
          item.orderNumber === orderNumber &&
          item.customer?.email?.toLowerCase() ===
            user?.email?.toLowerCase()
      );
    } catch {
      return null;
    }
  }, [orderNumber, user?.email]);

  if (!order) {
    return (
      <div className="min-h-[70vh] bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-8 text-center shadow-sm">
          <AlertCircle size={48} className="mx-auto mb-4 text-red-500" />
          <h1 className="text-2xl font-bold text-gray-900">
            Order Not Found
          </h1>
          <p className="mt-2 text-gray-600">
            We couldn't find this order in your account.
          </p>
          <Link
            to="/account/orders"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const status = String(order.orderStatus || "Pending")
    .replaceAll("_", " ")
    .toLowerCase();

  const isCancelled = status === "cancelled";
  const isDelivered = status === "delivered" || status === "completed";
  const isPickup = order.fulfillment === "pickup";

  const stages = [
    {
      title: "Order Placed",
      description: "Your order has been submitted.",
      icon: Package,
      completed: true,
    },
    {
      title: "Order Confirmed",
      description: "Your order has been confirmed.",
      icon: CheckCircle,
      completed: ["confirmed", "processing", "shipped", "ready for pickup", "delivered", "collected", "completed"].includes(status),
    },
    {
      title: "Processing",
      description: "Your items are being prepared.",
      icon: Clock,
      completed: ["processing", "shipped", "ready for pickup", "delivered", "collected", "completed"].includes(status),
    },
    {
      title: isPickup ? "Ready for Pickup" : "Shipped",
      description: isPickup
        ? "Your order will be ready for collection."
        : "Your order is on its way.",
      icon: isPickup ? Store : Truck,
      completed: isPickup
        ? ["ready for pickup", "collected"].includes(status)
        : ["shipped", "delivered", "completed"].includes(status),
    },
    {
      title: isPickup ? "Collected" : "Delivered",
      description: isPickup
        ? "Your order has been collected."
        : "Your order has been delivered.",
      icon: CheckCircle,
      completed: isPickup
        ? status === "collected"
        : isDelivered,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/account/orders"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to My Orders
        </Link>

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            ORDER TRACKING
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Track Your Order
          </h1>
          <p className="mt-2 text-gray-600">
            Order number: <strong>{order.orderNumber}</strong>
          </p>
        </div>

        {isCancelled ? (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-5">
            <h2 className="font-bold text-red-700">Order Cancelled</h2>
            <p className="mt-1 text-sm text-red-600">
              This order has been cancelled. Contact CodeCraft support if you need assistance.
            </p>
          </div>
        ) : (
          <section className="mb-6 rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="mb-6 text-lg font-bold text-gray-900">
              Order Progress
            </h2>

            <div className="space-y-7">
              {stages.map((stage, index) => {
                const Icon = stage.icon;

                return (
                  <div key={stage.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${
                          stage.completed
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      {index !== stages.length - 1 && (
                        <div
                          className={`mt-2 h-10 w-0.5 ${
                            stage.completed
                              ? "bg-green-400"
                              : "bg-gray-200"
                          }`}
                        />
                      )}
                    </div>

                    <div className="pt-1">
                      <h3
                        className={`font-semibold ${
                          stage.completed
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-5 text-lg font-bold text-gray-900">
            Order Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Order Date</p>
              <p className="mt-1 font-medium text-gray-900">
                {formatDate(order.createdAt)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Current Status</p>
              <p className="mt-1 font-semibold capitalize text-gray-900">
                {status}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Payment Status</p>
              <p className="mt-1 font-medium capitalize text-gray-900">
                {String(order.paymentStatus || "Pending")}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Fulfillment</p>
              <p className="mt-1 font-medium capitalize text-gray-900">
                {order.fulfillment || "Not specified"}
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/order-confirmation/${encodeURIComponent(order.orderNumber)}`}
            className="rounded-lg border border-blue-600 px-5 py-3 font-semibold text-blue-600 hover:bg-blue-50"
          >
            View Order Details
          </Link>

          <Link
            to="/products"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderTracking;
