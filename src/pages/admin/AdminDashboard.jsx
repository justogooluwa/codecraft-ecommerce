import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  ShoppingCart,
  Users,
  CreditCard,
  Clock,
  CheckCircle,
  ArrowUpRight,
  ArrowRight,
  AlertTriangle,
  BarChart3,
} from "lucide-react";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const AdminDashboard = () => {
  const orders = useMemo(() => {
    try {
      return JSON.parse(
        localStorage.getItem("codecraft-orders") || "[]"
      );
    } catch {
      return [];
    }
  }, []);

  const products = useMemo(() => {
    try {
      return JSON.parse(
        localStorage.getItem("codecraft-products") || "[]"
      );
    } catch {
      return [];
    }
  }, []);

  const customers = useMemo(() => {
    const uniqueCustomers = new Map();

    orders.forEach((order) => {
      const email = order.customer?.email?.toLowerCase();

      if (email) {
        uniqueCustomers.set(email, order.customer);
      }
    });

    return Array.from(uniqueCustomers.values());
  }, [orders]);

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

  const totalSales = orders
    .filter(
      (order) =>
        !["cancelled", "refunded"].includes(getStatus(order))
    )
    .reduce(
      (total, order) => total + Number(order.total || 0),
      0
    );

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 6);

  const stats = [
    {
      title: "Total Sales Value",
      value: formatCurrency(totalSales),
      icon: CreditCard,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingCart,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Total Customers",
      value: customers.length,
      icon: Users,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
    {
      title: "Products in Catalogue",
      value: products.length || "—",
      icon: Package,
      color: "text-orange-600",
      background: "bg-orange-50",
    },
  ];

  const quickActions = [
    {
      title: "Manage Products",
      description: "Add, edit and remove products.",
      icon: Package,
      link: "/admin/products",
    },
    {
      title: "Manage Orders",
      description: "View and process customer orders.",
      icon: ShoppingCart,
      link: "/admin/orders",
    },
    {
      title: "Manage Customers",
      description: "View your registered customers.",
      icon: Users,
      link: "/admin/customers",
    },
    {
      title: "Manage Payments",
      description: "Monitor payments and installments.",
      icon: CreditCard,
      link: "/admin/payments",
    },
  ];

  const statusClass = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      processing: "bg-blue-100 text-blue-700",
      "in progress": "bg-blue-100 text-blue-700",
      completed: "bg-green-100 text-green-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              CODECRAFT MANAGEMENT
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-500">
              Monitor your store and manage daily operations.
            </p>
          </div>

          <Link
            to="/admin/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Package size={18} />
            Manage Products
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
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-gray-500">
                      {stat.title}
                    </p>

                    <p className="mt-2 truncate text-2xl font-bold text-gray-900">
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

        {/* Order Overview */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <Clock className="text-yellow-600" size={23} />
              <p className="font-medium text-gray-600">
                Pending Orders
              </p>
            </div>
            <p className="mt-4 text-3xl font-bold text-gray-900">
              {pendingOrders.length}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-600" size={23} />
              <p className="font-medium text-gray-600">
                Completed Orders
              </p>
            </div>
            <p className="mt-4 text-3xl font-bold text-gray-900">
              {completedOrders.length}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-red-600" size={23} />
              <p className="font-medium text-gray-600">
                Cancelled Orders
              </p>
            </div>
            <p className="mt-4 text-3xl font-bold text-gray-900">
              {cancelledOrders.length}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Store Management
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Quickly access your store management modules.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.link}
                  className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={26} className="text-blue-600" />
                    <ArrowUpRight
                      size={19}
                      className="text-gray-400 transition group-hover:text-blue-600"
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-gray-900">
                    {action.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {action.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Orders */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Orders
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                The latest customer purchases.
              </p>
            </div>

            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Orders <ArrowRight size={17} />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <BarChart3
                size={45}
                className="mx-auto mb-4 text-gray-300"
              />
              <h3 className="font-semibold text-gray-900">
                No orders yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Order Number</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {recentOrders.map((order) => {
                    const status = String(
                      order.orderStatus || "Pending"
                    )
                      .replaceAll("_", " ")
                      .toLowerCase();

                    return (
                      <tr key={order.orderNumber}>
                        <td className="px-5 py-4 font-semibold text-gray-900">
                          {order.orderNumber}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {order.customer?.fullName || "Customer"}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                          {formatCurrency(order.total)}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass(status)}`}>
                            {status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <Link
                            to={`/admin/orders/${encodeURIComponent(order.orderNumber)}`}
                            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default AdminDashboard;
