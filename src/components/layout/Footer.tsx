import { Link } from "react-router-dom";
import {
  Cog,
  MapPin,
  Mail,
  Phone,
  Shield,
  FileText,
  ExternalLink,
  ArrowRight,
  Atom,
  Factory,
  Verified,
  Zap,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-industrial-charcoal border-t border-border overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[gridMove_20s_linear_infinite]" />
      </div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div
            className="lg:col-span-1 animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            <Link
              to="/"
              className="group/logo flex items-center gap-3 mb-6 relative inline-block"
            >
              <div className="relative w-12 h-12">
                {/* Rotating Rings */}
                <div className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-[spin_15s_linear_infinite]" />
                <div className="absolute inset-1 border border-accent/20 rounded-lg animate-[spin_10s_linear_infinite_reverse]" />

                {/* Main Logo Container */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center backdrop-blur-sm border border-primary/30 group-hover/logo:border-primary/60 transition-all duration-500 group-hover/logo:scale-110 group-hover/logo:shadow-lg group-hover/logo:shadow-primary/30">
                  <Factory className="w-6 h-6 text-primary relative z-10 group-hover/logo:scale-110 group-hover/logo:rotate-12 transition-all duration-300" />
                  {/* Pulsing Glow */}
                  <div className="absolute inset-0 bg-primary/20 rounded-lg animate-pulse opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Atom Icon - Creative & Unique */}
                <div className="absolute -top-1 -right-1 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500">
                  <div className="relative">
                    {/* Rotating Atom Rings */}
                    <div
                      className="absolute inset-0 border border-primary/60 rounded-full animate-[spin_3s_linear_infinite]"
                      style={{ width: "16px", height: "16px" }}
                    />
                    <div
                      className="absolute inset-0 border border-accent/60 rounded-full animate-[spin_2s_linear_infinite_reverse]"
                      style={{
                        width: "12px",
                        height: "12px",
                        top: "2px",
                        left: "2px",
                      }}
                    />
                    {/* Atom Center */}
                    <Atom className="w-4 h-4 text-primary relative z-10 animate-pulse" />
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-primary/30 rounded-full blur-sm animate-pulse" />
                  </div>
                </div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-foreground group-hover/logo:text-primary transition-colors duration-300 relative">
                  DEMAI
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover/logo:w-full transition-all duration-500" />
                </div>
                <div className="text-xs text-muted-foreground tracking-widest uppercase group-hover/logo:text-foreground transition-colors duration-300">
                  Technology
                </div>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Industrial machinery, equipment, and technology solutions for
              global businesses.
            </p>
            <div className="group/badge relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover/badge:opacity-100 rounded-lg transition-opacity duration-500" />
              <Verified className="w-4 h-4 text-primary relative z-10 group-hover/badge:scale-110 transition-transform duration-300" />
              <span className="text-xs font-semibold text-primary relative z-10">
                Compliance Ready
              </span>
            </div>
          </div>

          {/* Products */}
          <div
            className="animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.2s" }}
          >
            <h3 className="font-display text-sm uppercase tracking-wider text-foreground mb-6 relative inline-block">
              Products
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent" />
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/products/machinery", label: "Industrial Machinery" },
                { to: "/products/equipment", label: "Industrial Equipment" },
                { to: "/products/tools", label: "Tools & Measuring" },
                { to: "/products/components", label: "Motors & Components" },
                { to: "/products/electrical", label: "Electrical Equipment" },
                { to: "/products/specialty", label: "Specialty Tech" },
              ].map((item, index) => (
                <li key={item.to} className="group/link">
                  <Link
                    to={item.to}
                    className="relative flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300 group-hover/link:translate-x-1"
                  >
                    <span className="absolute -left-4 w-0 h-0.5 bg-primary group-hover/link:w-3 transition-all duration-300" />
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                    <span className="relative">{item.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover/link:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div
            className="animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.3s" }}
          >
            <h3 className="font-display text-sm uppercase tracking-wider text-foreground mb-6 relative inline-block">
              Company
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent" />
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/about", label: "About Us", icon: null },
                { to: "/solutions", label: "Solutions", icon: null },
                {
                  to: "/compliance",
                  label: "Compliance & Verification",
                  icon: Shield,
                },
                { to: "/contact", label: "Contact", icon: null },
              ].map((item) => (
                <li key={item.to} className="group/link">
                  <Link
                    to={item.to}
                    className="relative flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300 group-hover/link:translate-x-1"
                  >
                    <span className="absolute -left-4 w-0 h-0.5 bg-primary group-hover/link:w-3 transition-all duration-300" />
                    {item.icon ? (
                      <item.icon className="w-3 h-3 opacity-60 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300" />
                    ) : (
                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                    )}
                    <span className="relative">{item.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover/link:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Contact */}
          <div
            className="animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.4s" }}
          >
            <h3 className="font-display text-sm uppercase tracking-wider text-foreground mb-6 relative inline-block">
              Policies
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent" />
            </h3>
            <ul className="space-y-3 mb-8">
              {[
                { to: "/policies/terms", label: "Terms & Conditions" },
                { to: "/policies/shipping", label: "Shipping Policy" },
                { to: "/policies/returns", label: "Returns & Refunds" },
                { to: "/policies/privacy", label: "Privacy Policy" },
              ].map((item) => (
                <li key={item.to} className="group/link">
                  <Link
                    to={item.to}
                    className="relative flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300 group-hover/link:translate-x-1"
                  >
                    <span className="absolute -left-4 w-0 h-0.5 bg-primary group-hover/link:w-3 transition-all duration-300" />
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                    <span className="relative">{item.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover/link:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-display text-sm uppercase tracking-wider text-foreground mb-6 relative inline-block">
              Contact
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent" />
            </h3>
            <ul className="space-y-4">
              <li className="group/contact">
                <a
                  href="mailto:contact@demai-tech.com"
                  className="relative flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-all duration-300 group-hover/contact:translate-x-1"
                >
                  <div className="relative mt-0.5">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover/contact:opacity-100 transition-opacity duration-300" />
                    <Mail className="w-4 h-4 text-primary relative z-10 group-hover/contact:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <span className="block group-hover/contact:text-foreground transition-colors">
                      contact@demai-tech.com
                    </span>
                    <span className="text-xs text-muted-foreground/60">
                      [placeholder]
                    </span>
                  </div>
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/contact:opacity-100 group-hover/contact:translate-x-0 transition-all duration-300 mt-1" />
                </a>
              </li>
              <li className="group/contact">
                <a
                  href="tel:+8600000000"
                  className="relative flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-all duration-300 group-hover/contact:translate-x-1"
                >
                  <div className="relative mt-0.5">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover/contact:opacity-100 transition-opacity duration-300" />
                    <Phone className="w-4 h-4 text-primary relative z-10 group-hover/contact:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <span className="block group-hover/contact:text-foreground transition-colors">
                      +86 0000 0000
                    </span>
                    <span className="text-xs text-muted-foreground/60">
                      [placeholder]
                    </span>
                  </div>
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/contact:opacity-100 group-hover/contact:translate-x-0 transition-all duration-300 mt-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Bar */}
      <div className="relative border-t border-border bg-industrial-black overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto px-4 py-6 relative z-10">
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-4 animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.5s" }}
          >
            <div className="group/legal flex items-start gap-3 text-xs text-muted-foreground">
              <div className="relative mt-0.5 flex-shrink-0">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover/legal:opacity-100 transition-opacity duration-300" />
                <MapPin className="w-4 h-4 text-primary relative z-10 group-hover/legal:scale-110 transition-transform duration-300" />
              </div>
              <p className="leading-relaxed">
                <span className="font-display text-foreground group-hover/legal:text-primary transition-colors duration-300">
                  Hong Kong Demai Technology Co., Ltd.
                </span>{" "}
                — Room 1502, Yi Shi Commercial Building, 253–261 Hennessy Road,
                Wan Chai, Hong Kong — Industrial Machinery & Technology Sector —{" "}
                <span className="relative inline-flex items-center gap-1 text-primary font-semibold group-hover/legal:scale-105 transition-transform duration-300">
                  <Zap className="w-3 h-3 animate-pulse" />
                  Compliance Ready
                </span>
              </p>
            </div>
            <div className="text-xs text-muted-foreground group/copyright hover:text-foreground transition-colors duration-300">
              © {new Date().getFullYear()} Hong Kong Demai Technology Co., Ltd.
              <br className="md:hidden" />
              <span className="md:inline md:ml-1">All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
