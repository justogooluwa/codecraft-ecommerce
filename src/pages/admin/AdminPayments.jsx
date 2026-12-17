
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CreditCard,
  Wallet,
  Clock,
  CheckCircle,
  Eye,
  X,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

const STORAGE_KEY = "codecraft-orders";

const AdminPayments = () => {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      setOrders(Array.isArray(saved) ? saved : []);
    } catch {
      setOrders([]);
    }
  }, []);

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

  const getPaymentStatus = (order) =>
    order.paymentStatus || "Pending";

  const getPaymentDetails = (order) => {
    const installment = order.paymentType === "installment";
    const total = Number(order.total) || 0;

    const amountPaid =
      Number(order.amountPaid) ||
      (getPaymentStatus(order).toLowerCase() === "paid"
        ? total
        : 0);

    return {
      total,
      amountPaid: Math.min(amountPaid, total),
      balance: Math.max(total - amountPaid, 0),
      installment,
    };
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        String(order.orderNumber || "").toLowerCase().includes(search) ||
        String(order.customer?.fullName || order.customer?.name || "")
          .toLowerCase()
          .includes(search) ||
        String(order.customer?.email || "")
          .toLowerCase()
          .includes(search);

      const status = getPaymentStatus(order);

      const matchesStatus =
        statusFilter === "All" ||
        status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, statusFilter]);

  const paymentStats = useMemo(() => {
    return orders.reduce(
      (stats, order) => {
        const details = getPaymentDetails(order);

        stats.totalOrderValue += details.total;
        stats.amountCollected += details.amountPaid;
        stats.outstanding += details.balance;

        if (getPaymentStatus(order).toLowerCase() === "paid") {
          stats.paidOrders += 1;
        } else if (
          getPaymentStatus(order).toLowerCase() === "pending"
        ) {
          stats.pendingOrders += 1;
        }

        return stats;
      },
      {
        totalOrderValue: 0,
        amountCollected: 0,
        outstanding: 0,
        paidOrders: 0,
        pendingOrders: 0,
      }
    );
  }, [orders]);

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-50 text-green-700";
      case "failed":
        return "bg-red-50 text-red-700";
      case "partially paid":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-orange-50 text-orange-700";
    }
  };

  const updatePaymentStatus = (orderNumber, newStatus) => {
    const updatedOrders = orders.map((order) => {
      if (order.orderNumber !== orderNumber) return order;

      const total = Number(order.total) || 0;

      return {
        ...order,
        paymentStatus: newStatus,
        amountPaid:
          newStatus === "Paid"
            ? total
            : newStatus === "Pending" || newStatus === "Failed"
              ? 0
              : Number(order.amountPaid) || 0,
      };
    });

    setOrders(updatedOrders);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));

    const updatedSelectedOrder = updatedOrders.find(
      (order) => order.orderNumber === orderNumber
    );

    setSelectedOrder(updatedSelectedOrder || null);
  };

  const paymentStatuses = [
    "Pending",
    "Partially Paid",
    "Paid",
    "Failed",
  ];

  return (
    <div className="min-h-screen p-5 sm:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Payment Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor customer payments, outstanding balances and installment orders.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Order Value</p>
            <CreditCard size={22} className="text-blue-600" />
          </div>
          <p className="mt-3 text-xl font-bold text-gray-900">
            {formatCurrency(paymentStats.totalOrderValue)}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Amount Collected</p>
            <Wallet size={22} className="text-green-600" />
          </div>
          <p className="mt-3 text-xl font-bold text-gray-900">
            {formatCurrency(paymentStats.amountCollected)}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Outstanding Balance</p>
            <AlertCircle size={22} className="text-orange-500" />
          </div>
          <p className="mt-3 text-xl font-bold text-gray-900">
            {formatCurrency(paymentStats.outstanding)}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Paid Orders</p>
            <CheckCircle size={22} className="text-green-600" />
          </div>
          <p className="mt-3 text-xl font-bold text-gray-900">
            {paymentStats.paidOrders}
          </p>
        </div>
      </div>

      {/* Payments table */}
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
              placeholder="Search order or customer..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Payments</option>
            {paymentStatuses.map((status) => (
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
                <th className="px-5 py-4">Payment Type</th>
                <th className="px-5 py-4">Order Total</th>
                <th className="px-5 py-4">Amount Paid</th>
                <th className="px-5 py-4">Balance</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => {
                const details = getPaymentDetails(order);
                const status = getPaymentStatus(order);

                return (
                  <tr key={order.orderNumber} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(order.createdAt)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-900">
                        {order.customer?.fullName ||
                          order.customer?.name ||
                          "Customer"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.customer?.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {details.installment ? "Installment" : "One-time"}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                      {formatCurrency(details.total)}
                    </td>

                    <td className="px-5 py-4 text-sm text-green-700">
                      {formatCurrency(details.amountPaid)}
                    </td>

                    <td className="px-5 py-4 text-sm text-orange-700">
                      {formatCurrency(details.balance)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(status)}`}
                      >
                        {status}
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
                );
              })}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment details */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Payment Details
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

            <div className="space-y-5 p-5">
              <div>
                <p className="text-xs text-gray-500">Customer</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {selectedOrder.customer?.fullName ||
                    selectedOrder.customer?.name ||
                    "Customer"}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedOrder.customer?.email}
                </p>
              </div>

              {(() => {
                const details = getPaymentDetails(selectedOrder);

                return (
                  <div className="rounded-xl bg-gray-50 p-4">
                    <div className="flex justify-between py-2 text-sm">
                      <span className="text-gray-500">Order Total</span>
                      <span className="font-medium">
                        {formatCurrency(details.total)}
                      </span>
                    </div>

                    <div className="flex justify-between py-2 text-sm">
                      <span className="text-gray-500">Amount Paid</span>
                      <span className="font-medium text-green-700">
                        {formatCurrency(details.amountPaid)}
                      </span>
                    </div>

                    <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-bold">
                      <span>Outstanding</span>
                      <span className="text-orange-700">
                        {formatCurrency(details.balance)}
                      </span>
                    </div>
                  </div>
                );
              })()}

              <div>
                <h3 className="mb-2 font-semibold text-gray-900">
                  Payment Plan
                </h3>
                <p className="text-sm text-gray-600">
                  Type: {selectedOrder.paymentType || "One-time"}
                </p>

                {selectedOrder.installmentDetails && (
                  <>
                    <p className="text-sm text-gray-600">
                      Duration: {selectedOrder.installmentDetails.months} months
                    </p>
                    <p className="text-sm text-gray-600">
                      Monthly repayment:{" "}
                      {formatCurrency(
                        selectedOrder.installmentDetails.monthlyRepayment
                      )}
                    </p>
                    <p className="text-sm text-gray-600">
                      Deposit:{" "}
                      {formatCurrency(
                        selectedOrder.installmentDetails.depositAmount
                      )}
                    </p>
                  </>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-900">
                  Payment Status
                </label>

                <select
                  value={getPaymentStatus(selectedOrder)}
                  onChange={(e) =>
                    updatePaymentStatus(
                      selectedOrder.orderNumber,
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {paymentStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  Demonstration only. In production, payment status and
                  amounts must come from verified payment records.
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 p-5">
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPayments;
