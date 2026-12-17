import { Link } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Eye,
  Heart,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const discount = product.oldPrice
    ? Math.round(
        ((product.oldPrice - product.price) /
          product.oldPrice) * 100
      )
    : 0;

    

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden group hover:shadow-xl transition duration-300">

      <div className="relative bg-gray-50 h-56 overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            -{discount}%
          </span>
        )}

        <button
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:text-red-500"
        >
          <Heart size={18} />
        </button>

        {!product.isAvailable && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-bold">
              Out of Stock
            </span>
          </div>
        )}

      </div>

      <div className="p-5">

        <p className="text-xs text-gray-400 font-medium">
          {product.brand} · {product.category}
        </p>

        <h3 className="font-semibold text-gray-900 mt-2 line-clamp-2 min-h-12">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mt-3">
          <Star size={15} fill="#F59E0B" color="#F59E0B" />
          <span className="text-sm font-semibold">{product.rating}</span>
          <span className="text-xs text-gray-400">
            ({product.reviews} reviews)
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>

            {product.oldPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="text-xs text-blue-600 mt-2 font-medium">
            Flexible installment plans available
          </p>
        </div>

        <div className="flex gap-2 mt-5">

          <Link
            to={`/products/${product.id}`}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-lg flex justify-center items-center gap-2 transition"
          >
            <Eye size={16} />
            View Details
          </Link>

          <button
           onClick={() => addToCart(product, 1)}
            disabled={!product.isAvailable}
            aria-label="Add to cart"
            className="border border-gray-200 p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={18} />
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;
