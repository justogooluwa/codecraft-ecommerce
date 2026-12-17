import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  CreditCard,
  Star,
} from "lucide-react";
import { getProducts } from "../services/productService";

const categories = [
  "Smartphones",
  "Laptops",
  "Tablets",
  "Accessories",
  "Gaming",
  "Smart Watches",
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();

        setProducts(
          data.filter(
            (product) =>
              product.isFeatured === true &&
              Number(product.stock) > 0
          ).slice(0, 4)
        );
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const formatCurrency = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="mb-6 inline-block rounded-full bg-blue-500/20 px-4 py-2 text-sm font-semibold text-blue-300">
              Technology made accessible
            </span>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Upgrade Your
              <span className="text-blue-500"> Digital </span>
              Lifestyle.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
              Discover premium electronics, smart gadgets and
              everyday technology. Shop once or enjoy flexible
              installment payment options with CodeCraft.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-700"
              >
                Explore Products
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/products"
                className="rounded-lg border border-gray-600 px-7 py-4 font-semibold hover:bg-white/10"
              >
                View Deals
              </Link>
            </div>

            <div className="mt-12 flex gap-8">
              <div>
                <h3 className="text-2xl font-bold">100%</h3>
                <p className="text-sm text-gray-400">Secure shopping</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Flexible</h3>
                <p className="text-sm text-gray-400">Payment plans</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Quality</h3>
                <p className="text-sm text-gray-400">Genuine gadgets</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
              alt="Premium electronics and gadgets"
              className="h-[420px] w-full rounded-2xl object-cover"
            />

            <div className="absolute bottom-5 left-5 rounded-xl bg-white p-4 text-gray-900 shadow-xl">
              <p className="text-sm text-gray-500">Shop smarter</p>
              <p className="text-lg font-bold">Pay your way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-gray-100">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: ShieldCheck,
              title: "Secure Payments",
              desc: "Protected checkout",
            },
            {
              icon: Truck,
              title: "Flexible Delivery",
              desc: "Home delivery or pickup",
            },
            {
              icon: CreditCard,
              title: "Flexible Payments",
              desc: "Installments available",
            },
            {
              icon: ShoppingBag,
              title: "Quality Products",
              desc: "Shop with confidence",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon className="text-blue-600" size={27} />

              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">EXPLORE</p>
            <h2 className="mt-2 text-3xl font-bold">Shop by Category</h2>
          </div>

          <Link
            to="/products"
            className="text-sm font-semibold text-blue-600"
          >
            View All <ArrowRight size={16} className="inline" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="rounded-xl border border-gray-200 p-6 text-center transition hover:border-blue-500 hover:bg-blue-50"
            >
              <ShoppingBag
                className="mx-auto mb-3 text-blue-600"
                size={30}
              />
              <h3 className="text-sm font-semibold">{category}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-9">
            <p className="text-sm font-semibold text-blue-600">
              OUR COLLECTION
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Featured Products
            </h2>

            <p className="mt-2 text-gray-500">
              Discover technology that makes everyday life better.
            </p>
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500">
              Loading featured products...
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
              <ShoppingBag
                size={35}
                className="mx-auto mb-3 text-gray-400"
              />
              <h3 className="font-semibold text-gray-900">
                No featured products available
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Check back soon for our latest products.
              </p>
              <Link
                to="/products"
                className="mt-5 inline-block font-semibold text-blue-600"
              >
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <Link
                  to={`/products/${product.id}`}
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:shadow-lg"
                >
                  <div className="h-56 overflow-hidden bg-gray-100">
                    <img
                      src={
                        product.images?.[0] ||
                        product.image ||
                        "https://placehold.co/600x400?text=CodeCraft"
                      }
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-gray-400">
                      {product.category}
                    </p>

                    <h3 className="mt-2 font-semibold">
                      {product.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          size={15}
                          fill={
                            index < Math.round(Number(product.rating) || 0)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      ))}
                      <span className="ml-1 text-xs text-gray-400">
                        ({product.reviews || 0})
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold">
                        {formatCurrency(product.price)}
                      </span>

                      <span className="text-sm font-semibold text-blue-600">
                        View Details
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Installment Promotion */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-blue-600 p-8 text-white md:flex-row md:p-14">
          <div>
            <p className="text-sm font-semibold text-blue-200">
              FLEXIBLE SHOPPING
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Get your gadgets.
              <br />
              Pay in installments.
            </h2>

            <p className="mt-4 max-w-lg text-blue-100">
              Enjoy flexible payment options on eligible products.
              Choose a plan that works with your budget.
            </p>
          </div>

          <Link
            to="/products"
            className="whitespace-nowrap rounded-lg bg-white px-7 py-4 font-bold text-blue-600 hover:bg-gray-100"
          >
            Start Shopping
            <ArrowRight className="ml-2 inline" size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
