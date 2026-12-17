import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle,
  Package,
  Truck,
  Store,
  CreditCard,
  CalendarDays,
  ArrowRight,
  ShoppingBag,
  MapPin,
  Clock,
  AlertCircle,
} from "lucide-react";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const OrderConfirmation = () => {
  const { orderNumber } = useParams();

  const order = useMemo(() => {
    try {
      const orders = JSON.parse(
        localStorage.getItem("codecraft-orders") || "[]"
      );

      return orders.find(
        (item) => item.orderNumber === orderNumber
      );
    } catch {
      return null;
    }
  }, [orderNumber]);

  if (!order) {
    return (
      <div className="min-h-[70vh] bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
          <h1 className="text-2xl font-bold text-gray-900">
            Order Not Found
          </h1>
          <p className="mt-3 text-gray-600">
            We couldn't find this order. Please check the order number.
          </p>
          <Link
            to="/account/orders"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            View My Orders <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const isPickup = order.fulfillment === "pickup";
  const isInstallment = order.paymentType === "installment";

  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">

        {/* Confirmation Header */}
        <div className="mb-8 text-center">
          <CheckCircle
            size={68}
            className="mx-auto mb-4 text-green-500"
          />

          <h1 className="text-3xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="mt-3 text-gray-600">
            Thank you for shopping with CodeCraft.
            Your order has been received.
          </p>

          <div className="mt-5 inline-block rounded-lg bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Order Number
            </p>
            <p className="mt-1 text-lg font-bold text-blue-600">
              {order.orderNumber}
            </p>
          </div>
        </div>

        {/* Order Status */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <Package className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Order Status</p>
                <p className="font-semibold capitalize text-gray-900">
                  {String(order.orderStatus || "Pending").replaceAll("_", " ")}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <CreditCard className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Payment Status</p>
                <p className="font-semibold capitalize text-gray-900">
                  {String(order.paymentStatus || "Pending").replaceAll("_", " ")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Order Details */}
        <div className="space-y-6">

          {/* Products */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              <ShoppingBag className="text-blue-600" size={22} />
              <h2 className="text-lg font-bold text-gray-900">
                Order Items
              </h2>
            </div>

            <div className="divide-y divide-gray-100">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-lg bg-gray-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                    <p className="mt-2 font-semibold text-gray-900">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Customer Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-bold text-gray-900">
              Customer Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="mt-1 font-medium text-gray-900">
                  {order.customer?.fullName || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="mt-1 break-all font-medium text-gray-900">
                  {order.customer?.email || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="mt-1 font-medium text-gray-900">
                  {order.customer?.phone || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Order Date</p>
                <p className="mt-1 font-medium text-gray-900">
                  {formatDate(order.createdAt)}
                </p>
              </div>
            </div>
          </section>

          {/* Fulfillment */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              {isPickup ? (
                <Store className="text-blue-600" size={22} />
              ) : (
                <Truck className="text-blue-600" size={22} />
              )}

              <h2 className="text-lg font-bold text-gray-900">
                {isPickup ? "Store Pickup Details" : "Delivery Details"}
              </h2>
            </div>

            {isPickup ? (
              <div className="flex gap-3">
                <MapPin className="mt-1 text-gray-400" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">
                    {order.pickupLocation?.name || "Pickup location"}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {order.pickupLocation?.address || "Not available"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <MapPin className="mt-1 text-gray-400" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">
                    Delivery Address
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {[
                      order.deliveryAddress?.address,
                      order.deliveryAddress?.city,
                      order.deliveryAddress?.state,
                    ]
                      .filter(Boolean)
                      .join(", ") || "Not available"}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
              <Clock size={17} />
              <span>
                Delivery or pickup arrangements will be confirmed separately.
              </span>
            </div>
          </section>

          {/* Payment Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              <CreditCard className="text-blue-600" size={22} />
              <h2 className="text-lg font-bold text-gray-900">
                Payment Information
              </h2>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Payment Type</span>
                <span className="font-medium capitalize text-gray-900">
                  {isInstallment ? "Installment Payment" : "Full Payment"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(order.subtotal)}
                </span>
              </div>

              {isInstallment && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Installment Interest</span>
                  <span className="font-medium text-gray-900">
                    {formatCurrency(
                      order.installmentDetails?.interestAmount ??
                      (order.total - order.subtotal - (order.deliveryFee || 0))
                    )}
                  </span>
                </div>
              )}

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Delivery Fee</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(order.deliveryFee)}
                </span>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-4 text-base">
                <span className="font-bold text-gray-900">Order Total</span>
                <span className="font-bold text-blue-600">
                  {formatCurrency(order.total)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Amount Due Now</span>
                <span className="font-semibold text-gray-900">
                  {formatCurrency(order.amountDueNow)}
                </span>
              </div>

              {isInstallment && (
                <>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Remaining Balance</span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(order.installmentDetails?.remainingBalance)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Monthly Repayment</span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(order.installmentDetails?.monthlyRepayment)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Installment Duration</span>
                    <span className="font-medium text-gray-900">
                      {order.installmentDetails?.months || 0} months
                    </span>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/account/orders"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            <CalendarDays size={18} />
            View Order History
          </Link>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmation;
