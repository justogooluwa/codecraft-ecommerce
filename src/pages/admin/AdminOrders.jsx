
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Eye,
  X,
  ShoppingCart,
  Clock,
  CheckCircle,
  XCircle,
  Package,
  Truck,
  Store,
} from "lucide-react";

const STORAGE_KEY = "codecraft-orders";

const orderStatuses = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Ready for Pickup",
  "Delivered",
  "Collected",
  "Cancelled",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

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

  const getCustomerName = (order) =>
    order.customer?.fullName ||
    order.customer?.name ||
    order.customer?.email ||
    "Unknown Customer";

  const getCustomerEmail = (order) =>
    order.customer?.email || "No email";

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        String(order.orderNumber || "").toLowerCase().includes(search) ||
        getCustomerName(order).toLowerCase().includes(search) ||
        getCustomerEmail(order).toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        order.orderStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, statusFilter]);

  const updateOrderStatus = (orderNumber, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.orderNumber === orderNumber
        ? { ...order, orderStatus: newStatus }
        : order
    );

    setOrders(updatedOrders);

    if (selectedOrder?.orderNumber === orderNumber) {
      setSelectedOrder({
        ...selectedOrder,
        orderStatus: newStatus,
      });
    }
  };

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "Pending"
  ).length;
  const processingOrders = orders.filter(
    (order) =>
      ["Confirmed", "Processing"].includes(order.orderStatus)
  ).length;
  const completedOrders = orders.filter(
    (order) =>
      ["Delivered", "Collected"].includes(order.orderStatus)
  ).length;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
      case "Collected":
        return "bg-green-50 text-green-700";

      case "Cancelled":
        return "bg-red-50 text-red-700";

      case "Processing":
      case "Shipped":
      case "Ready for Pickup":
      case "Confirmed":
        return "bg-blue-50 text-blue-700";

      default:
        return "bg-orange-50 text-orange-700";
    }
  };

  const getStatusIcon = (status) => {
    if (["Delivered", "Collected"].includes(status)) {
      return <CheckCircle size={14} />;
    }

    if (status === "Cancelled") {
      return <XCircle size={14} />;
    }

    if (["Shipped", "Ready for Pickup"].includes(status)) {
      return <Truck size={14} />;
    }

    if (status === "Processing") {
      return <Package size={14} />;
    }

    return <Clock size={14} />;
  };

  const getFulfillment = (order) => {
    if (order.fulfillment === "pickup") return "Store Pickup";
    if (order.fulfillment === "delivery") return "Home Delivery";
    return order.fulfillment || "Not specified";
  };

  return (
    <div className="min-h-screen p-5 sm:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Order Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View customer orders and manage their fulfilment status.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Orders</p>
            <ShoppingCart className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold">{totalOrders}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Pending Orders</p>
            <Clock className="text-orange-500" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold">{pendingOrders}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Processing</p>
            <Package className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold">{processingOrders}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Completed</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold">{completedOrders}</p>
        </div>
      </div>

      {/* Orders table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search order number or customer..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Orders</option>
            {orderStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Order</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.orderNumber} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-900">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.items?.length || 0} item(s)
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-900">
                      {getCustomerName(order)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {getCustomerEmail(order)}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(order.total)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-600">
                      {order.paymentStatus || "Pending"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(order.orderStatus)}`}
                    >
                      {getStatusIcon(order.orderStatus)}
                      {order.orderStatus || "Pending"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order details modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Order Details
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedOrder.orderNumber}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">Customer</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {getCustomerName(selectedOrder)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {getCustomerEmail(selectedOrder)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {selectedOrder.customer?.phone || "No phone number"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Order Date</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {formatDate(selectedOrder.createdAt)}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">Fulfilment</p>
                  <p className="font-medium text-gray-900">
                    {getFulfillment(selectedOrder)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  Ordered Products
                </h3>

                <div className="divide-y divide-gray-100 rounded-lg border border-gray-200">
                  {selectedOrder.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 p-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-semibold text-gray-900">
                        {formatCurrency(
                          Number(item.price) * Number(item.quantity)
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                </div>

                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-500">Delivery fee</span>
                  <span>{formatCurrency(selectedOrder.deliveryFee)}</span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-3 font-bold">
                  <span>Order Total</span>
                  <span>{formatCurrency(selectedOrder.total)}</span>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-gray-500">Amount Due Now</span>
                  <span className="font-semibold">
                    {formatCurrency(selectedOrder.amountDueNow)}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-gray-900">
                  Payment Information
                </h3>
                <p className="text-sm text-gray-600">
                  Payment type: {selectedOrder.paymentType || "Not specified"}
                </p>
                <p className="text-sm text-gray-600">
                  Payment status: {selectedOrder.paymentStatus || "Pending"}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-900">
                  Update Order Status
                </label>

                <select
                  value={selectedOrder.orderStatus || "Pending"}
                  onChange={(e) =>
                    updateOrderStatus(
                      selectedOrder.orderNumber,
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {orderStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  Updating this status also updates the customer's order
                  tracking information on this browser.
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 p-5">
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Close Order Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
