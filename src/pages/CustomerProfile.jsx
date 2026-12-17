import { useAuth } from "../context/AuthContext";
import { User, Mail, Phone, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const CustomerProfile = () => {
  const { user } = useAuth();

  const customer = {
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/account"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              My Profile
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View and manage your personal information.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                <User size={19} className="text-gray-400" />
                <span className="text-gray-700">
                  {customer.fullName || "Not available"}
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                <Mail size={19} className="text-gray-400" />
                <span className="text-gray-700">
                  {customer.email || "Not available"}
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                <Phone size={19} className="text-gray-400" />
                <span className="text-gray-700">
                  {customer.phone || "Not available"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
            Profile editing will be enabled when we connect the customer
            account API.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
