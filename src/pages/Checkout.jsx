import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Store,
  Truck,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import CheckoutTerms from "../components/CheckoutTerms";
import { getProductById } from "../services/productService";

import {
  deliveryFees,
  pickupLocations,
} from "../data/fulfillmentOption";

const defaultInstallmentPlans = [
  { months: 3, interestRate: 0 },
  { months: 6, interestRate: 5 },
  { months: 12, interestRate: 10 },
];

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { cartItems, clearCart } = useCart();

  const directPurchase = location.state?.purchase || null;
  const isDirectPurchase = Boolean(directPurchase);

  const [directProduct, setDirectProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(isDirectPurchase);

  const [fulfillment, setFulfillment] = useState(
    directPurchase?.deliveryType || "delivery"
  );

  const [paymentType, setPaymentType] = useState(
    directPurchase?.purchaseType === "installment"
      ? "installment"
      : "full"
  );

  const [installmentMonths, setInstallmentMonths] = useState(
    directPurchase?.installmentPlan?.months || 3
  );

  const [depositPercentage, setDepositPercentage] = useState(
    directPurchase?.installmentPlan?.depositPercentage || 30
  );

  const [selectedPickupLocation, setSelectedPickupLocation] =
    useState("");

  const [termsAccepted, setTermsAccepted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  // Load the product when checkout starts from Product Details.
  useEffect(() => {
    if (!directPurchase?.productId) {
      setLoadingProduct(false);
      return;
    }

    const loadDirectProduct = async () => {
      try {
        setLoadingProduct(true);

        const product = await getProductById(
          directPurchase.productId
        );

        setDirectProduct(product || null);
      } catch (error) {
        console.error("Unable to load purchased product:", error);
        setDirectProduct(null);
      } finally {
        setLoadingProduct(false);
      }
    };

    loadDirectProduct();
  }, [directPurchase?.productId]);

  // Support both direct purchase and cart checkout.
  const checkoutItems = useMemo(() => {
    if (isDirectPurchase) {
      if (!directProduct) return [];

      return [
        {
          ...directProduct,
          quantity: Math.max(
            1,
            Number(directPurchase.quantity) || 1
          ),
        },
      ];
    }

    return cartItems;
  }, [
    isDirectPurchase,
    directProduct,
    directPurchase,
    cartItems,
  ]);

  const subtotal = checkoutItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  // Use product-specific plans for direct purchases.
  const installmentPlans = useMemo(() => {
    const productPlans = directProduct?.installmentOptions;

    if (Array.isArray(productPlans) && productPlans.length > 0) {
      return productPlans;
    }

    return defaultInstallmentPlans;
  }, [directProduct]);

  const selectedPlan = installmentPlans.find(
    (plan) => Number(plan.months) === Number(installmentMonths)
  );

  const interestRate = Number(selectedPlan?.interestRate) || 0;

  const totalWithInterest =
    subtotal + subtotal * (interestRate / 100);

  const depositAmount =
    totalWithInterest * (depositPercentage / 100);

  const remainingBalance =
    totalWithInterest - depositAmount;

  const monthlyRepayment =
    installmentMonths > 0
      ? remainingBalance / installmentMonths
      : 0;

  const deliveryFee =
    fulfillment === "delivery"
      ? deliveryFees[formData.state.trim()] ?? deliveryFees.Other
      : 0;

  const orderTotal =
    (paymentType === "installment"
      ? totalWithInterest
      : subtotal) + deliveryFee;

  const amountDueNow =
    paymentType === "installment"
      ? depositAmount + deliveryFee
      : orderTotal;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loadingProduct) {
      alert("Please wait while your product loads.");
      return;
    }

    if (checkoutItems.length === 0) {
      alert("There are no products to checkout.");
      navigate("/products");
      return;
    }

    // Validate stock before creating the order.
    const invalidItem = checkoutItems.find(
      (item) =>
        item.isAvailable === false ||
        Number(item.stock) < Number(item.quantity) ||
        Number(item.stock) <= 0
    );

    if (invalidItem) {
      alert(
        `${invalidItem.name} does not have enough stock available.`
      );
      return;
    }

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      alert("Please complete your contact information.");
      return;
    }

    if (
      fulfillment === "delivery" &&
      (!formData.address.trim() ||
        !formData.city.trim() ||
        !formData.state.trim())
    ) {
      alert("Please complete your delivery address.");
      return;
    }

    if (
      fulfillment === "pickup" &&
      !selectedPickupLocation
    ) {
      alert("Please select a pickup location.");
      return;
    }

    if (!termsAccepted) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    if (
      paymentType === "installment" &&
      (!selectedPlan || depositPercentage < 30)
    ) {
      alert("Please select a valid installment plan and deposit.");
      return;
    }

    const orderNumber = `CC-${Date.now()}`;

    const newOrder = {
      orderNumber,

      customer: { ...formData },

      items: checkoutItems.map((item) => ({ ...item })),

      fulfillment,

      deliveryFee,

      deliveryAddress:
        fulfillment === "delivery"
          ? {
              address: formData.address,
              city: formData.city,
              state: formData.state,
            }
          : null,

      pickupLocation:
        fulfillment === "pickup"
          ? pickupLocations.find(
              (location) =>
                String(location.id) === selectedPickupLocation
            )
          : null,

      paymentType,

      subtotal,

      total: orderTotal,

      amountDueNow,

      amountPaid: 0,

      installmentDetails:
        paymentType === "installment"
          ? {
              months: installmentMonths,
              interestRate,
              depositPercentage,
              depositAmount,
              remainingBalance,
              monthlyRepayment,
            }
          : null,

      termsAccepted,
      termsAcceptedAt: new Date().toISOString(),

      orderStatus: "Pending",
      paymentStatus: "Pending",

      createdAt: new Date().toISOString(),
    };

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem("codecraft-orders") || "[]"
      );

      if (!Array.isArray(existingOrders)) {
        throw new Error("Invalid order data.");
      }

      localStorage.setItem(
        "codecraft-orders",
        JSON.stringify([...existingOrders, newOrder])
      );

      // A direct purchase did not come from the cart.
      if (!isDirectPurchase) {
        clearCart();
      }

      navigate(`/order-confirmation/${orderNumber}`);
    } catch (error) {
      console.error("Order creation failed:", error);

      alert("Unable to create your order. Please try again.");
    }
  };

  if (loadingProduct) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading your product...
      </div>
    );
  }

  if (isDirectPurchase && !directProduct) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <h2 className="text-xl font-bold">
          Product could not be loaded
        </h2>

        <button
          onClick={() => navigate("/products")}
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Browse Products
        </button>
      </div>
    );
  }

  if (checkoutItems.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <ShoppingBag size={50} className="text-gray-300" />

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Your cart is empty
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Add products to your cart before checking out.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <button
          type="button"
          onClick={() => navigate(isDirectPurchase ? `/products/${directPurchase.productId}` : "/cart")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-blue-600"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <h1 className="text-2xl font-bold text-gray-900">
          Checkout
        </h1>

        <p className="mt-2 text-gray-500">
          Complete your information to place your order.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3"
        >
          <div className="space-y-6 lg:col-span-2">

            {/* Contact Information */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-semibold">
                Contact Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    name: "fullName",
                    label: "Full Name",
                    type: "text",
                  },
                  {
                    name: "email",
                    label: "Email Address",
                    type: "email",
                  },
                  {
                    name: "phone",
                    label: "Phone Number",
                    type: "tel",
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      {field.label}
                    </label>

                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Fulfillment */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-semibold">
                Delivery Method
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setFulfillment("delivery")}
                  className={`rounded-lg border p-5 text-left transition ${
                    fulfillment === "delivery"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <Truck className="mb-3 text-blue-600" />

                  <h3 className="font-semibold">Home Delivery</h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Deliver your order to your address.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("pickup")}
                  className={`rounded-lg border p-5 text-left transition ${
                    fulfillment === "pickup"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <Store className="mb-3 text-blue-600" />

                  <h3 className="font-semibold">Store Pickup</h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Collect your order from our store.
                  </p>
                </button>
              </div>

              {fulfillment === "delivery" && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    { name: "address", label: "Street Address" },
                    { name: "city", label: "City" },
                    { name: "state", label: "State" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        {field.label}
                      </label>

                      <input
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
                      />
                    </div>
                  ))}
                </div>
              )}

              {fulfillment === "pickup" && (
                <div className="mt-6">
                  <label className="mb-3 block text-sm font-semibold text-gray-700">
                    Select Pickup Location
                  </label>

                  <div className="space-y-3">
                    {pickupLocations.map((location) => (
                      <label
                        key={location.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                          selectedPickupLocation === String(location.id)
                            ? "border-blue-600 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="pickupLocation"
                          value={location.id}
                          checked={
                            selectedPickupLocation === String(location.id)
                          }
                          onChange={(e) =>
                            setSelectedPickupLocation(e.target.value)
                          }
                          className="mt-1 accent-blue-600"
                        />

                        <div>
                          <p className="font-semibold text-gray-900">
                            {location.name}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            {location.address}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Payment Type */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-semibold">
                Payment Option
              </h2>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                  <input
                    type="radio"
                    name="paymentType"
                    value="full"
                    checked={paymentType === "full"}
                    onChange={() => setPaymentType("full")}
                    className="accent-blue-600"
                  />

                  <div>
                    <p className="font-semibold">Pay in Full</p>
                    <p className="text-sm text-gray-500">
                      Pay the entire order amount.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                  <input
                    type="radio"
                    name="paymentType"
                    value="installment"
                    checked={paymentType === "installment"}
                    onChange={() => setPaymentType("installment")}
                    className="accent-blue-600"
                  />

                  <div>
                    <p className="font-semibold">
                      Installment Payment
                    </p>

                    <p className="text-sm text-gray-500">
                      Spread your payments over an agreed period.
                    </p>
                  </div>
                </label>
              </div>
            </section>

            {/* Installment Plan */}
            {paymentType === "installment" && (
              <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold">
                  Installment Plan Details
                </h2>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Select Repayment Duration
                </label>

                <div className="grid grid-cols-3 gap-3">
                  {installmentPlans.map((plan) => (
                    <button
                      key={plan.months}
                      type="button"
                      onClick={() =>
                        setInstallmentMonths(Number(plan.months))
                      }
                      className={`rounded-lg border p-3 text-center ${
                        installmentMonths === Number(plan.months)
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-gray-200"
                      }`}
                    >
                      <p className="font-semibold">
                        {plan.months} Months
                      </p>

                      <p className="mt-1 text-xs">
                        {plan.interestRate}% Interest
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Deposit Percentage
                    </label>

                    <span className="font-semibold text-blue-600">
                      {depositPercentage}%
                    </span>
                  </div>

                  <input
                    type="range"
                    min={directProduct?.minimumDepositPercentage ?? 30}
                    max="100"
                    step="5"
                    value={depositPercentage}
                    onChange={(e) =>
                      setDepositPercentage(Number(e.target.value))
                    }
                    className="w-full accent-blue-600"
                  />

                  <p className="mt-1 text-xs text-gray-500">
                    Minimum required deposit is{" "}
                    {directProduct?.minimumDepositPercentage ?? 30}%.
                  </p>
                </div>

                <div className="mt-6 space-y-3 rounded-lg bg-gray-50 p-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Total with interest
                    </span>
                    <strong>{formatCurrency(totalWithInterest)}</strong>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Initial Deposit
                    </span>
                    <strong>{formatCurrency(depositAmount)}</strong>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Remaining Balance
                    </span>
                    <strong>{formatCurrency(remainingBalance)}</strong>
                  </div>

                  <div className="border-t pt-3">
                    <p className="text-sm text-gray-500">
                      Monthly Repayment
                    </p>

                    <p className="mt-1 text-2xl font-bold text-blue-600">
                      {formatCurrency(monthlyRepayment)}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      For {installmentMonths} months
                    </p>
                  </div>
                </div>
              </section>
            )}

            <CheckoutTerms
              accepted={termsAccepted}
              onChange={setTermsAccepted}
            />
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4">
              {checkoutItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {item.name}
                    </p>

                    <p className="text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    {formatCurrency(
                      Number(item.price) * Number(item.quantity)
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-5 border-t" />

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">
                  {formatCurrency(subtotal)}
                </span>
              </div>

              {paymentType === "installment" && (
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Installment Interest
                  </span>

                  <span className="font-semibold">
                    {formatCurrency(totalWithInterest - subtotal)}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-500">Delivery Fee</span>

                <span className="font-semibold">
                  {deliveryFee === 0
                    ? "Free"
                    : formatCurrency(deliveryFee)}
                </span>
              </div>

              <div className="flex justify-between border-t pt-4 text-lg font-bold">
                <span>Total</span>
                <span>{formatCurrency(orderTotal)}</span>
              </div>

              {paymentType === "installment" && (
                <div className="rounded-lg bg-blue-50 p-4">
                  <div className="flex justify-between text-sm">
                    <span>Initial Deposit</span>
                    <strong>{formatCurrency(depositAmount)}</strong>
                  </div>

                  <div className="mt-2 flex justify-between text-sm">
                    <span>Due Now (including delivery)</span>
                    <strong>{formatCurrency(amountDueNow)}</strong>
                  </div>

                  <div className="mt-2 flex justify-between text-sm">
                    <span>Monthly Repayment</span>
                    <strong>{formatCurrency(monthlyRepayment)}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex gap-2 rounded-lg bg-green-50 p-3 text-xs text-green-700">
              <ShieldCheck size={18} className="shrink-0" />

              <span>
                Your order information will be saved securely in this
                demo checkout.
              </span>
            </div>

            <button
              type="submit"
              disabled={loadingProduct}
              className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              Place Order
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              By placing your order, you agree to our purchase terms.
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
