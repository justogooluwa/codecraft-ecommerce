import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  Headphones,
} from "lucide-react";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const { totalItems } = useCart();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "Deals", path: "/products?sort=deals" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-6">

          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Headphones size={23} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              Code<span className="text-blue-600">Craft</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center flex-1 max-w-xs relative">
            <Search
              size={18}
              className="absolute left-3 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search gadgets..."
              className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="hidden md:flex items-center gap-5">
           <Link
            to="/cart"
            className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
          >
            <ShoppingCart size={23} />

            <span className="hidden md:inline text-sm font-medium">
              Cart
            </span>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

            <Link
              to="/login"
              className="flex items-center gap-2 text-sm font-semibold text-gray-700"
            >
              <UserRound size={20} />
              Sign In
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition"
            >
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-gray-700"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden py-5 border-t border-gray-100 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenu(false)}
                className="block text-gray-700 font-medium"
              >
                {item.name}
              </Link>
            ))}

            <Link to="/login" className="block text-blue-600 font-semibold">
              Sign In
            </Link>

            <Link to="/register" className="block text-blue-600 font-semibold">
              Create Account
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
