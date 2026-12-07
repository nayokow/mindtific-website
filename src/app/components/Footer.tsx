import { Link } from "react-router";
import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { AppStoreBadge } from "@/app/components/AppStoreBadge";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
};

export function Footer() {
  return (
    <footer className="bg-[#152A6E] py-16">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-white text-2xl font-bold mb-4">
              MINDTIFIC
            </h3>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs mb-6">
              Confident parents. Resilient kids. Inner strength that doesn't need applause.
            </p>
            <AppStoreBadge size="sm" className="border border-white/10" />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/our-approach" onClick={scrollToTop} className="text-white/70 hover:text-white transition-colors text-sm">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" onClick={scrollToTop} className="text-white/70 hover:text-white transition-colors text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/the-science" onClick={scrollToTop} className="text-white/70 hover:text-white transition-colors text-sm">
                  The Science
                </Link>
              </li>
              <li>
                <a href="/insights" className="text-white/70 hover:text-white transition-colors text-sm">
                  Insights
                </a>
              </li>
              <li>
                <Link to="/about" onClick={scrollToTop} className="text-white/70 hover:text-white transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/quiz" onClick={scrollToTop} className="text-white/70 hover:text-white transition-colors text-sm">
                  Philosophy Quiz
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <Mail className="w-4 h-4" />
                <a href="mailto:hello@mindtific.com" className="hover:text-white transition-colors">
                  hello@mindtific.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <Phone className="w-4 h-4" />
                <a href="tel:+16506090491" className="hover:text-white transition-colors">
                  +1 (650) 609-0491
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            &copy; 2026 Mindtific Edutech Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#E8846B]" fill="#E8846B" />
            <Link to="/privacy-policy" onClick={scrollToTop} className="text-white/60 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <span className="text-white/60 text-sm">|</span>
            <Link to="/terms-of-service" onClick={scrollToTop} className="text-white/60 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
