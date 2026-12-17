
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { getProducts } from "../services/productService";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

const Cart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalItems,
  } = useCart();

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Unable to validate cart products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const validatedItems = useMemo(() => {
    return cartItems.map((item) => {
      const latestProduct = products.find(
        (product) => String(product.id) === String(item.id)
      );

      if (!latestProduct) {
        return {
          ...item,
          unavailable: true,
          unavailableReason: "This product is no longer available.",
        };
      }

      const stock = Number(latestProduct.stock) || 0;

      return {
        ...item,
        ...latestProduct,
        price: Number(latestProduct.price) || 0,
        stock,
        unavailable: latestProduct.isAvailable === false || stock <= 0,
        unavailableReason:
          latestProduct.isAvailable === false || stock <= 0
            ? "This product is currently out of stock."
            : item.quantity > stock
              ? `Only ${stock} unit(s) currently available.`
              : "",
      };
    });
  }, [cartItems, products]);

  const unavailableItems = validatedItems.filter(
    (item) =>
      item.unavailable ||
      item.quantity > item.stock
  );

  const currentSubtotal = validatedItems.reduce(
    (total, item) =>
      total + (item.unavailable ? 0 : item.price * item.quantity),
    0
  );

  const handleCheckout = () => {
    if (loading || unavailableItems.length > 0) return;

    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center max-w-md w-full">
          <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <ShoppingCart size={35} className="text-blue-600" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mt-6">
            Your cart is empty
          </h1>

          <p className="text-gray-500 mt-3">
            You haven't added any products to your shopping cart yet.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg mt-7 transition"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 mb-4"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            You have {totalItems} item(s) in your cart.
          </p>
        </div>

        {unavailableItems.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex gap-3">
            <AlertTriangle className="text-amber-600 shrink-0" size={21} />

            <div>
              <p className="font-semibold text-amber-800">
                Please review your cart
              </p>
              <p className="text-sm text-amber-700 mt-1">
                Some products are unavailable or exceed current stock.
                Update their quantities or remove them before checkout.
              </p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5">
            {validatedItems.map((item) => {
              const image =
                item.images?.[0] ||
                item.image ||
                "https://placehold.co/400x400?text=Product";

              const hasStockIssue =
                item.unavailable || item.quantity > item.stock;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row gap-5"
                >
                  <div className="w-full sm:w-36 h-36 bg-gray-50 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-xs text-gray-400 font-medium">
                          {item.brand} · {item.category}
                        </p>

                        <h2 className="font-bold text-gray-900 mt-2">
                          {item.name}
                        </h2>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="text-gray-400 hover:text-red-600 transition h-fit"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>

                    <p className="text-blue-600 font-bold mt-3">
                      {formatPrice(item.price)}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          className="p-2 hover:bg-gray-100 disabled:opacity-40"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="px-4 font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          disabled={
                            item.unavailable ||
                            item.quantity >= item.stock
                          }
                          aria-label="Increase quantity"
                          className="p-2 hover:bg-gray-100 disabled:opacity-40"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-gray-400">
                          Item Total
                        </p>
                        <p className="font-bold text-gray-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>

                    {hasStockIssue && (
                      <p className="text-xs text-amber-600 mt-3">
                        {item.unavailableReason}
                      </p>
                    )}

                    {!item.unavailable &&
                      item.quantity >= item.stock && (
                        <p className="text-xs text-amber-600 mt-3">
                          Maximum available stock selected.
                        </p>
                      )}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-4 mt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total Items</span>
                  <span className="font-semibold">{totalItems}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">
                    {formatPrice(currentSubtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-gray-500">
                    Calculated at checkout
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">
                      Estimated Total
                    </span>
                    <span className="text-xl font-bold text-blue-600">
                      {formatPrice(currentSubtotal)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={loading || unavailableItems.length > 0}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg mt-7 transition"
              >
                {loading ? "Validating Cart..." : "Proceed to Checkout"}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-5">
                <ShieldCheck size={17} className="text-green-600" />
                Secure shopping and protected checkout
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Cart;
