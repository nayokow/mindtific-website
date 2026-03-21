import { Link } from "react-router";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E8ECF4]"
        style={{ boxShadow: 'var(--shadow-nav)' }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors z-50">
            <span className="text-lg md:text-xl font-bold">Mindtific</span>
          </Link>

          {/* Center Links - Desktop Only */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            <Link
              to="/our-approach"
              className="text-[#6B7280] hover:text-[#152A6E] transition-colors text-sm font-medium"
            >
              Our Approach
            </Link>
            <Link
              to="/how-it-works"
              className="text-[#6B7280] hover:text-[#152A6E] transition-colors text-sm font-medium"
            >
              How It Works
            </Link>
            <a
              href="/insights"
              className="text-[#6B7280] hover:text-[#152A6E] transition-colors text-sm font-medium"
            >
              Insights
            </a>
            <Link
              to="/about"
              className="text-[#6B7280] hover:text-[#152A6E] transition-colors text-sm font-medium"
            >
              About
            </Link>
            <a
              href="https://mindtific.com/blog/"
              className="text-[#6B7280] hover:text-[#152A6E] transition-colors text-sm font-medium"
            >
              Blog
            </a>
          </div>

          {/* Login Button - Desktop */}
          <a href="https://app.mindtific.com" className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#152A6E] text-white px-6 py-3 rounded-2xl hover:bg-[#2E4A8E] transition-all font-semibold text-sm"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              Login
            </motion.button>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#152A6E] z-50 w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F5F2EB] transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-40 bg-white md:hidden pt-16"
        >
          <div className="flex flex-col items-center justify-center h-full gap-6 px-8 pb-20">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors text-2xl font-semibold"
            >
              Home
            </Link>
            <Link
              to="/our-approach"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors text-2xl font-semibold"
            >
              Our Approach
            </Link>
            <Link
              to="/how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors text-2xl font-semibold"
            >
              How It Works
            </Link>
            <a
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors text-2xl font-semibold"
            >
              Insights
            </a>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors text-2xl font-semibold"
            >
              About
            </Link>
            <a
              href="https://mindtific.com/blog/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#152A6E] hover:text-[#2E4A8E] transition-colors text-2xl font-semibold"
            >
              Blog
            </a>
            <a
              href="https://app.mindtific.com"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full max-w-xs"
            >
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl hover:bg-[#2E4A8E] transition-all font-semibold mt-8 w-full"
                style={{ boxShadow: 'var(--shadow-button)' }}
              >
                Login
              </motion.button>
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
