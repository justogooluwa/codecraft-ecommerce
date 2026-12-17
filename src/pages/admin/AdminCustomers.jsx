
import { useMemo, useState } from "react";
import {
  Users,
  Search,
  Eye,
  X,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
} from "lucide-react";

const AdminCustomers = () => {
  const [orders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("codecraft-orders")) || [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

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

  // Build customer records from existing orders.
  const customers = useMemo(() => {
    const customerMap = new Map();

    orders.forEach((order) => {
      const customer = order.customer || {};
      const email = customer.email?.trim().toLowerCase();

      if (!email) return;

      if (!customerMap.has(email)) {
        customerMap.set(email, {
          email,
          fullName: customer.fullName || customer.name || "Unknown Customer",
          phone: customer.phone || "Not provided",
          address: customer.address || "",
          city: customer.city || "",
          state: customer.state || "",
          orders: [],
          firstOrderDate: order.createdAt,
          lastOrderDate: order.createdAt,
          totalOrderValue: 0,
        });
      }

      const record = customerMap.get(email);

      record.orders.push(order);

      if (
        order.createdAt &&
        (!record.firstOrderDate ||
          new Date(order.createdAt) < new Date(record.firstOrderDate))
      ) {
        record.firstOrderDate = order.createdAt;
      }

      if (
        order.createdAt &&
        (!record.lastOrderDate ||
          new Date(order.createdAt) > new Date(record.lastOrderDate))
      ) {
        record.lastOrderDate = order.createdAt;
      }

      if (customer.phone) record.phone = customer.phone;
      if (customer.address) record.address = customer.address;
      if (customer.city) record.city = customer.city;
      if (customer.state) record.state = customer.state;

      if (order.orderStatus !== "Cancelled") {
        record.totalOrderValue += Number(order.total) || 0;
      }
    });

    return Array.from(customerMap.values()).sort(
      (a, b) =>
        new Date(b.lastOrderDate || 0) -
        new Date(a.lastOrderDate || 0)
    );
  }, [orders]);

  const filteredCustomers = customers.filter((customer) => {
    const search = searchTerm.toLowerCase();

    return (
      customer.fullName.toLowerCase().includes(search) ||
      customer.email.includes(search) ||
      customer.phone.toLowerCase().includes(search)
    );
  });

  const totalCustomers = customers.length;

  const returningCustomers = customers.filter(
    (customer) => customer.orders.length > 1
  ).length;

  const totalCustomerOrders = orders.length;

  const totalOrderValue = orders
    .filter((order) => order.orderStatus !== "Cancelled")
    .reduce((total, order) => total + (Number(order.total) || 0), 0);

  const getOrderStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
      case "Collected":
        return "bg-green-50 text-green-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      case "Processing":
      case "Confirmed":
      case "Shipped":
      case "Ready for Pickup":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-orange-50 text-orange-700";
    }
  };

  return (
    <div className="min-h-screen p-5 sm:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Customer Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View customers and understand their order activity.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Customers</p>
            <Users className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {totalCustomers}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Returning Customers</p>
            <ShoppingBag className="text-green-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {returningCustomers}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Orders</p>
            <ShoppingBag className="text-purple-600" size={22} />
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {totalCustomerOrders}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Order Value</p>
          <p className="mt-3 text-xl font-bold text-gray-900">
            {formatCurrency(totalOrderValue)}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Excludes cancelled orders; not verified revenue.
          </p>
        </div>
      </div>

      {/* Customer table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5">
          <div className="relative max-w-md">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, email or phone..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Total Order Value</th>
                <th className="px-5 py-4">Last Order</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCustomers.map((customer) => (
                <tr key={customer.email} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700">
                        {customer.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {customer.fullName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {customer.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {customer.phone}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-900">
                    {customer.orders.length}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(customer.totalOrderValue)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(customer.lastOrderDate)}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No customers found. Customers appear here after placing
                    an order.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer details modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Customer Details
                </h2>
                <p className="text-sm text-gray-500">
                  Customer profile and order history
                </p>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-2xl font-bold text-blue-700">
                  {selectedCustomer.fullName.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {selectedCustomer.fullName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selectedCustomer.orders.length > 1
                      ? "Returning Customer"
                      : "Customer"}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-1 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="break-all text-sm font-medium text-gray-900">
                      {selectedCustomer.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-1 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm font-medium text-gray-900">
                      {selectedCustomer.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Address</p>
                    <p className="text-sm font-medium text-gray-900">
                      {[
                        selectedCustomer.address,
                        selectedCustomer.city,
                        selectedCustomer.state,
                      ]
                        .filter(Boolean)
                        .join(", ") || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={18} className="mt-1 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">First Order</p>
                    <p className="text-sm font-medium text-gray-900">
                      {formatDate(selectedCustomer.firstOrderDate)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Total Orders</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {selectedCustomer.orders.length}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Total Order Value</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {formatCurrency(selectedCustomer.totalOrderValue)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                  Order History
                </h3>

                <div className="space-y-3">
                  {selectedCustomer.orders.map((order) => (
                    <div
                      key={order.orderNumber}
                      className="flex flex-col justify-between gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {order.orderNumber}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {formatDate(order.createdAt)} ·{" "}
                          {order.items?.length || 0} item(s)
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-sm font-semibold text-gray-900">
                          {formatCurrency(order.total)}
                        </p>
                        <span
                          className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${getOrderStatusStyle(order.orderStatus)}`}
                        >
                          {order.orderStatus || "Pending"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 p-5">
              <button
                onClick={() => setSelectedCustomer(null)}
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

export default AdminCustomers;
