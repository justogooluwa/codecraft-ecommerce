import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ShoppingCart,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import ProductGallery from "../components/ProductGallery";
import InstallmentCalculator from "../components/InstallmentCalculator";
import PurchaseTerms from "../components/PurchaseTerms";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/productService";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [purchaseType, setPurchaseType] = useState("once");
  const [quantity, setQuantity] = useState(1);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [deliveryType, setDeliveryType] = useState("delivery");
  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);

        setProduct(data || null);
        setQuantity(1);
        setSelectedPlan(null);
        setCartMessage("");
      } catch (err) {
        console.error("Failed to load product:", err);
        setError("Unable to load this product. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        <p className="mt-4 text-gray-500">Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="mt-3 text-gray-500">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Product not found</h2>

        <Link to="/products" className="mt-4 text-blue-600">
          Back to Products
        </Link>
      </div>
    );
  }

  const stock = Math.max(0, Number(product.stock) || 0);

  const available =
    product.isAvailable !== false && stock > 0;

  const images =
    product.images?.filter(Boolean).length > 0
      ? product.images.filter(Boolean)
      : product.image
        ? [product.image]
        : ["https://placehold.co/900x700?text=CodeCraft"];

  const installmentOptions = product.installmentOptions || [];

  const handlePurchase = () => {
    if (!acceptedTerms) {
      alert("Please accept the purchase terms.");
      return;
    }

    if (purchaseType === "installment" && !selectedPlan) {
      alert("Please select an installment plan.");
      return;
    }

    if (!available || quantity > stock) {
      alert("The requested quantity is unavailable.");
      return;
    }

    const purchase = {
      productId: product.id,
      quantity,
      purchaseType,
      installmentPlan:
        purchaseType === "installment" ? selectedPlan : null,
      deliveryType,
      acceptedTerms,
    };

    navigate("/checkout", {
      state: { purchase },
    });
  };

  const handleAddToCart = () => {
    if (!available || quantity > stock) {
      alert("The requested quantity is unavailable.");
      return;
    }

    addToCart(product, quantity);
    setCartMessage("Product added to your cart successfully.");

    setTimeout(() => {
      setCartMessage("");
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <span>/</span>

          <Link to="/products" className="hover:text-blue-600">
            Products
          </Link>

          <span>/</span>

          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Product Images */}
          <ProductGallery
            images={images}
            name={product.name}
          />

          {/* Product Information */}
          <div>
            <p className="text-sm font-semibold text-blue-600">
              {product.brand} · {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="text-amber-500">★</span>

              <strong>{product.rating || 0}</strong>

              <span className="text-gray-400">
                ({product.reviews || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <span className="text-3xl font-bold">
                {formatPrice(product.price)}
              </span>

              {Number(product.oldPrice) > Number(product.price) && (
                <span className="ml-3 text-gray-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            {/* Availability */}
            <p
              className={`mt-4 text-sm font-semibold ${
                available ? "text-green-600" : "text-red-600"
              }`}
            >
              {available
                ? `${stock} units available`
                : "Currently unavailable"}
            </p>

            <p className="mt-5 leading-relaxed text-gray-600">
              {product.description || "No product description available."}
            </p>

            {/* Quantity */}
            <div className="mt-7">
              <label className="text-sm font-semibold">
                Quantity
              </label>

              <div className="mt-3 flex items-center gap-4">
                <button
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((current) => current - 1)
                  }
                  className="rounded-lg border p-2 disabled:opacity-40"
                >
                  <Minus size={18} />
                </button>

                <span className="font-bold">{quantity}</span>

                <button
                  disabled={!available || quantity >= stock}
                  onClick={() =>
                    setQuantity((current) =>
                      Math.min(current + 1, stock)
                    )
                  }
                  className="rounded-lg border p-2 disabled:opacity-40"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Purchase Type */}
            <div className="mt-8">
              <h3 className="mb-4 font-bold">
                Choose Your Purchase Option
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setPurchaseType("once");
                    setSelectedPlan(null);
                  }}
                  className={`rounded-xl border p-4 text-left ${
                    purchaseType === "once"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <p className="font-bold">Buy Once</p>
                  <p className="mt-2 text-sm text-gray-500">
                    Pay in full
                  </p>
                </button>

                <button
                  disabled={installmentOptions.length === 0}
                  onClick={() => setPurchaseType("installment")}
                  className={`rounded-xl border p-4 text-left disabled:cursor-not-allowed disabled:opacity-50 ${
                    purchaseType === "installment"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <p className="font-bold">Installments</p>
                  <p className="mt-2 text-sm text-gray-500">
                    {installmentOptions.length > 0
                      ? "Pay over time"
                      : "Not available"}
                  </p>
                </button>
              </div>
            </div>

            {/* Installment Calculator */}
            {purchaseType === "installment" && (
              <InstallmentCalculator
                price={Number(product.price) * quantity}
                options={installmentOptions}
                minimumDepositPercentage={
                  product.minimumDepositPercentage ?? 30
                }
                onPlanChange={setSelectedPlan}
              />
            )}

            {/* Delivery */}
            <div className="mt-7">
              <h3 className="mb-3 font-bold">
                Delivery Option
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setDeliveryType("delivery")}
                  className={`rounded-xl border p-4 text-left ${
                    deliveryType === "delivery"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <Truck className="mb-2 text-blue-600" />
                  <p className="text-sm font-semibold">
                    Home Delivery
                  </p>
                </button>

                <button
                  onClick={() => setDeliveryType("pickup")}
                  className={`rounded-xl border p-4 text-left ${
                    deliveryType === "pickup"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <ShoppingCart className="mb-2 text-blue-600" />
                  <p className="text-sm font-semibold">
                    Store Pickup
                  </p>
                </button>
              </div>
            </div>

            {/* Terms */}
            <PurchaseTerms
              accepted={acceptedTerms}
              onChange={setAcceptedTerms}
            />

            {/* Cart Message */}
            {cartMessage && (
              <div className="mt-5 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                <CheckCircle2 size={18} />
                {cartMessage}
              </div>
            )}

            {/* Purchase Buttons */}
            <div className="mt-6 space-y-3">
              <button
                disabled={!available}
                onClick={handlePurchase}
                className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Proceed to Checkout
              </button>

              <button
                disabled={!available}
                onClick={handleAddToCart}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-4 font-bold disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-gray-500">
              <ShieldCheck size={20} />
              Secure shopping and protected checkout.
            </div>
          </div>
        </div>

        {/* Specifications */}
        <section className="mt-20 rounded-xl border border-gray-200 bg-white p-7">
          <h2 className="mb-6 text-2xl font-bold">
            Product Specifications
          </h2>

          {Object.keys(product.specifications || {}).length > 0 ? (
            <div className="divide-y divide-gray-100">
              {Object.entries(product.specifications).map(
                ([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-2 py-4 text-sm"
                  >
                    <span className="text-gray-500">{key}</span>
                    <span className="font-semibold">{value}</span>
                  </div>
                )
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Specifications will be available soon.
            </p>
          )}
        </section>

        <div className="mt-8 flex items-center gap-2 text-sm text-green-600">
          <CheckCircle2 size={18} />
          Quality products and flexible shopping options.
        </div>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>
      </div>
    </main>
  );
};

export default ProductDetails;
