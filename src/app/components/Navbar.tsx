import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, Download } from "lucide-react";
import { useState, useRef } from "react";

function ApproachDropdown() {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>(null);

  const enter = () => {
    if (timeout.current) clearTimeout(timeout.current);
    setOpen(true);
  };
  const leave = () => {
    timeout.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button className="flex items-center gap-1 text-[#6B7280] hover:text-[#152A6E] transition-colors text-sm font-medium cursor-pointer">
        Our Approach
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
          >
            <div
              className="bg-white rounded-2xl py-2 min-w-[200px] border border-[#E8ECF4]"
              style={{ boxShadow: "var(--shadow-modal)" }}
            >
              <Link
                to="/our-approach"
                className="flex items-start gap-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors rounded-xl mx-1"
              >
                <div className="w-8 h-8 rounded-lg bg-[#E8ECF4] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-[#152A6E]">M</span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-[#2D3436] block">Methodology</span>
                  <span className="text-xs text-[#9CA3AF]">How we build confident parents & resilient kids</span>
                </div>
              </Link>
              <Link
                to="/the-science"
                className="flex items-start gap-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors rounded-xl mx-1"
              >
                <div className="w-8 h-8 rounded-lg bg-[#F3E8FF] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-[#9333EA]">S</span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-[#2D3436] block">The Science</span>
                  <span className="text-xs text-[#9CA3AF]">How progress is measured, honestly</span>
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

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
            <ApproachDropdown />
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

          {/* Download Button - Desktop */}
          <Link to="/download">
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="hidden md:inline-flex items-center gap-2 bg-[#152A6E] text-white px-6 py-3 rounded-2xl hover:bg-[#2E4A8E] transition-all font-semibold text-sm cursor-pointer"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              <Download className="w-4 h-4" />
              Download App
            </motion.button>
          </Link>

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
              to="/the-science"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#9333EA] hover:text-[#7928CA] transition-colors text-lg font-medium pl-4"
            >
              The Science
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
            <Link
              to="/download"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-8 w-full max-w-xs"
            >
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl hover:bg-[#2E4A8E] transition-all font-semibold w-full inline-flex items-center justify-center gap-2 cursor-pointer"
                style={{ boxShadow: 'var(--shadow-button)' }}
              >
                <Download className="w-5 h-5" />
                Download App
              </motion.button>
            </Link>
          </div>
        </motion.div>
      )}
    </>
  );
}
