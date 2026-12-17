
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Stay Updated with CodeCraft
              </h2>
              <p className="text-gray-400 mt-2">
                Get updates on new arrivals, exclusive offers and special deals.
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                alert("Newsletter subscriptions will be available soon.");
              }}
              className="flex flex-col sm:flex-row gap-3 w-full lg:max-w-md"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 min-w-0 px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg transition"
              >
                Subscribe
                <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-extrabold text-white">
                Code<span className="text-blue-500">Craft</span>
              </h2>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-sm">
              Your trusted destination for quality electronics, smartphones,
              laptops, accessories and smart devices. Shop conveniently and
              enjoy flexible payment options.
            </p>

            <div className="flex items-center gap-3 mt-6">
              {[
                // { icon: Facebook, url: "https://facebook.com" },
                // { icon: Instagram, url: "https://instagram.com" },
                // { icon: Twitter, url: "https://x.com" },
                // { icon: Linkedin, url: "https://linkedin.com" },
              ].map(({ icon: Icon, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${url}`}
                  className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
              <li><Link to="/products" className="hover:text-blue-400 transition">Shop Products</Link></li>
              <li><Link to="/cart" className="hover:text-blue-400 transition">Shopping Cart</Link></li>
              <li><Link to="/account" className="hover:text-blue-400 transition">My Account</Link></li>
              <li><Link to="/account/orders" className="hover:text-blue-400 transition">Order History</Link></li>
            </ul>
          </div>

          {/* Customer support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Customer Support
            </h3>

            <ul className="space-y-4 text-sm">
              <li><Link to="/contact" className="hover:text-blue-400 transition">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition">Frequently Asked Questions</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-blue-400 transition">Shipping Information</Link></li>
              <li><Link to="/returns-policy" className="hover:text-blue-400 transition">Returns and Refunds</Link></li>
              <li><Link to="/terms" className="hover:text-blue-400 transition">Terms and Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Contact Information
            </h3>

            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={19} className="text-blue-500 shrink-0 mt-0.5" />
                <span>Lagos, Nigeria</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={19} className="text-blue-500 shrink-0" />
                <a href="tel:+2340000000000" className="hover:text-blue-400">
                  Contact number coming soon
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={19} className="text-blue-500 shrink-0" />
                <a href="mailto:support@codecraft.com" className="hover:text-blue-400">
                  support@codecraft.com
                </a>
              </li>
            </ul>

            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <ShieldCheck size={18} className="text-green-500" />
                Secure Shopping
              </div>

              <div className="flex items-center gap-2 text-sm">
                <CreditCard size={18} className="text-blue-500" />
                Flexible Payment Options
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 text-center">
            © {currentYear} CodeCraft. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Quality Technology. Flexible Payments.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
