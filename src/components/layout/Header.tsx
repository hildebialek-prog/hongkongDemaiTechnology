import { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Cog,
  Shield,
  Phone,
  FileText,
  Info,
  Sparkles,
  Package,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslatedCategory } from "@/utils/translations";

// Base product categories with English as default
const productCategoriesBase = [
  {
    key: "Industrial Machinery",
    href: "/products/machinery",
    icon: "⚙️",
  },
  {
    key: "Industrial Equipment",
    href: "/products/equipment",
    icon: "🔧",
  },
  {
    key: "Tools & Measuring",
    href: "/products/tools",
    icon: "📏",
  },
  {
    key: "Motors & Components",
    href: "/products/components",
    icon: "⚡",
  },
  {
    key: "Electrical Equipment",
    href: "/products/electrical",
    icon: "🔌",
  },
  {
    key: "Specialty Tech",
    href: "/products/specialty",
    icon: "💡",
  },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const location = useLocation();
  const navRefs = useRef<(HTMLDivElement | null)[]>([]);
  const currentLang = useLanguage();

  // Get translated product categories - memoized to avoid recalculation
  const productCategories = useMemo(() => {
    return productCategoriesBase.map((category) => {
      const translated = getTranslatedCategory(category.key, currentLang);
      return {
        ...category,
        name: translated.name,
        description: translated.description,
      };
    });
  }, [currentLang]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Magnetic hover effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      navRefs.current.forEach((ref, index) => {
        if (!ref || hoveredIndex !== index) return;
        const rect = ref.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = 100;
        const strength = Math.min(distance / maxDistance, 1);
        const moveX = (x / maxDistance) * 10 * (1 - strength);
        const moveY = (y / maxDistance) * 10 * (1 - strength);
        ref.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
      });
    };

    const handleMouseLeave = () => {
      navRefs.current.forEach((ref) => {
        if (ref) {
          ref.style.transform = "";
        }
      });
    };

    if (hoveredIndex !== null) {
      window.addEventListener("mousemove", handleMouseMove);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        handleMouseLeave();
      };
    }
  }, [hoveredIndex]);

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  const navItems = [
    { path: "/", label: "Home", icon: null },
    { path: "/products", label: "Products", icon: Package, isDropdown: true },
    { path: "/solutions", label: "Solutions", icon: null },
    { path: "/about", label: "About Us", icon: null },
    { path: "/compliance", label: "Compliance", icon: Shield },
    { path: "/contact", label: "Contact", icon: null },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border/80 shadow-lg shadow-primary/5"
          : "bg-background/80 backdrop-blur-xl border-b border-border/50"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo with Advanced Animations */}
          <Link
            to="/"
            className="flex items-center gap-3 group relative"
            aria-label="Home"
          >
            {/* Animated Background Glow */}
            <div className="absolute -inset-2 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110" />

            {/* Logo Container */}
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              {/* Rotating Outer Ring */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/20 to-transparent rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-700 ease-out" />

              {/* Pulsing Middle Ring */}
              <div className="absolute inset-1 bg-primary/40 rounded-lg animate-pulse group-hover:bg-primary/60 transition-colors duration-300" />

              {/* Main Logo Icon */}
              <div className="absolute inset-1 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-lg shadow-primary/50 group-hover:shadow-primary/70 transition-all duration-300 group-hover:scale-110">
                <Cog className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground animate-[spin_15s_linear_infinite] group-hover:animate-[spin_5s_linear_infinite] transition-all duration-300" />
              </div>

              {/* Sparkle Effect on Hover */}
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
            </div>

            {/* Text with Slide Animation */}
            <div className="hidden sm:block overflow-hidden">
              <div className="font-display text-lg md:text-xl font-bold text-foreground tracking-wide relative">
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  DEMAI
                </span>
                {/* Underline Animation */}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500 ease-out" />
              </div>
              <div className="text-[10px] md:text-xs text-muted-foreground tracking-widest uppercase transition-colors duration-300 group-hover:text-primary/80">
                Technology
              </div>
            </div>
          </Link>

          {/* Desktop Navigation with Revolutionary Animations */}
          <nav className="hidden lg:flex items-center">
            <NavigationMenu>
              <NavigationMenuList className="flex items-center gap-3">
                {navItems.map((item, index) => {
                  if (item.isDropdown && item.path === "/products") {
                    return (
                      <NavigationMenuItem key={item.path} className="relative">
                        <div
                          ref={(el) => {
                            navRefs.current[index] = el;
                          }}
                          onMouseEnter={() => setHoveredIndex(index)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          className="relative"
                        >
                          <NavigationMenuTrigger
                            className={cn(
                              "bg-transparent text-sm font-medium relative group/trigger transition-all duration-500",
                              "hover:bg-secondary/40 rounded-lg px-6 py-3 mx-1",
                              "border border-transparent hover:border-primary/30",
                              "overflow-hidden w-full",
                              isActive(item.path)
                                ? "text-primary border-primary/50"
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {/* Animated Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover/trigger:opacity-100 transition-opacity duration-500 -translate-x-full group-hover/trigger:translate-x-full" />

                            {/* Ripple Effect */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full scale-0 group-hover/trigger:scale-150 opacity-0 group-hover/trigger:opacity-100 transition-all duration-700" />

                            {/* Neon Trail Effect */}
                            <div className="absolute inset-0 bg-primary/30 blur-xl opacity-0 group-hover/trigger:opacity-100 transition-opacity duration-500" />

                            <span className="relative z-10 flex items-center gap-2">
                              {item.icon && (
                                <item.icon className="w-4 h-4 transition-all duration-500 group-hover/trigger:scale-125 group-hover/trigger:rotate-12 group-hover/trigger:text-primary" />
                              )}
                              <span className="relative">
                                {item.label}
                                {/* Glitch Effect */}
                                <span className="absolute inset-0 opacity-0 group-hover/trigger:opacity-20 group-hover/trigger:animate-[glitch_0.3s_infinite] text-primary blur-sm">
                                  {item.label}
                                </span>
                              </span>
                            </span>

                            {/* Active Indicator - Animated Wave */}
                            {isActive(item.path) && (
                              <div className="absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent animate-[wave_2s_ease-in-out_infinite]" />
                              </div>
                            )}

                            {/* 3D Tilt Effect Border */}
                            <div
                              className="absolute inset-0 rounded-lg border-2 border-primary/0 group-hover/trigger:border-primary/40 transition-all duration-500"
                              style={{
                                transform:
                                  "perspective(1000px) rotateX(0deg) rotateY(0deg)",
                              }}
                            />
                          </NavigationMenuTrigger>
                        </div>
                        <NavigationMenuContent>
                          <div className="w-[520px] p-6 bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl shadow-primary/10 animate-in fade-in-0 slide-in-from-top-2 duration-500">
                            {/* Animated Grid Background */}
                            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:20px_20px] animate-[gridMove_20s_linear_infinite]" />

                            <div className="grid grid-cols-2 gap-3 relative z-10">
                              {productCategories.map((category, idx) => (
                                <Link
                                  key={category.href}
                                  to={category.href}
                                  className="group/category relative block p-4 rounded-lg bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden"
                                  style={{
                                    animationDelay: `${idx * 80}ms`,
                                  }}
                                >
                                  {/* Particle Burst Effect */}
                                  <div className="absolute inset-0 opacity-0 group-hover/category:opacity-100 transition-opacity duration-500">
                                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary rounded-full animate-[particle1_0.6s_ease-out_forwards]" />
                                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary rounded-full animate-[particle2_0.6s_ease-out_forwards]" />
                                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary rounded-full animate-[particle3_0.6s_ease-out_forwards]" />
                                  </div>

                                  {/* Gradient Wave */}
                                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover/category:opacity-100 transition-opacity duration-500" />

                                  {/* Icon with 3D Effect */}
                                  <div
                                    className="text-2xl mb-2 transform group-hover/category:scale-125 group-hover/category:rotate-12 group-hover/category:translate-z-10 transition-all duration-500 relative z-10"
                                    style={{ transformStyle: "preserve-3d" }}
                                  >
                                    {category.icon}
                                  </div>

                                  <div className="font-medium text-foreground group-hover/category:text-primary transition-colors duration-500 relative z-10">
                                    {category.name}
                                  </div>

                                  <div className="text-xs text-muted-foreground mt-1 group-hover/category:text-foreground/80 transition-colors duration-500 relative z-10">
                                    {category.description}
                                  </div>

                                  {/* Animated Arrow with Trail */}
                                  <div className="absolute top-3 right-3 opacity-0 group-hover/category:opacity-100 transition-opacity duration-500 relative z-10">
                                    <Zap className="w-4 h-4 text-primary animate-pulse" />
                                    <Zap
                                      className="absolute inset-0 w-4 h-4 text-primary/50 blur-sm animate-pulse"
                                      style={{ animationDelay: "0.2s" }}
                                    />
                                  </div>
                                </Link>
                              ))}
                            </div>

                            <div className="mt-6 pt-4 border-t border-border relative z-10">
                              <Link
                                to="/products"
                                className="group/viewall flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors duration-300 relative overflow-hidden"
                              >
                                {/* Shimmer Effect */}
                                <span className="absolute inset-0 -translate-x-full group-hover/viewall:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000" />
                                <span className="relative z-10">
                                  View All Products
                                </span>
                                <span className="transform group-hover/viewall:translate-x-3 group-hover/viewall:scale-125 transition-all duration-300 relative z-10">
                                  →
                                </span>
                              </Link>
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    );
                  }

                  return (
                    <NavigationMenuItem key={item.path} className="relative">
                      <div
                        ref={(el) => {
                          navRefs.current[index] = el;
                        }}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className="relative"
                      >
                        <NavigationMenuLink asChild>
                          <Link
                            to={item.path}
                            className={cn(
                              "relative px-6 py-3 mx-1 text-sm font-medium rounded-lg transition-all duration-500 group/nav",
                              "hover:bg-secondary/40 border border-transparent hover:border-primary/30",
                              "overflow-hidden block",
                              isActive(item.path)
                                ? "text-primary border-primary/50"
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {/* Animated Gradient Wave */}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/15 to-primary/0 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-500 -translate-x-full group-hover/nav:translate-x-full" />

                            {/* Ripple Effect */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full scale-0 group-hover/nav:scale-150 opacity-0 group-hover/nav:opacity-100 transition-all duration-700" />

                            {/* Neon Glow */}
                            <div className="absolute inset-0 bg-primary/30 blur-xl opacity-0 group-hover/nav:opacity-100 transition-opacity duration-500" />

                            <span className="relative z-10 flex items-center gap-2">
                              {item.icon && (
                                <item.icon className="w-4 h-4 transition-all duration-500 group-hover/nav:scale-125 group-hover/nav:rotate-12 group-hover/nav:text-primary" />
                              )}
                              <span className="relative">
                                {item.label}
                                {/* Glitch Text Effect */}
                                <span className="absolute inset-0 opacity-0 group-hover/nav:opacity-20 group-hover/nav:animate-[glitch_0.3s_infinite] text-primary blur-sm">
                                  {item.label}
                                </span>
                              </span>
                            </span>

                            {/* Active Indicator - Animated Wave */}
                            {isActive(item.path) && (
                              <div className="absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent animate-[wave_2s_ease-in-out_infinite]" />
                              </div>
                            )}

                            {/* 3D Border Effect */}
                            <div className="absolute inset-0 rounded-lg border-2 border-primary/0 group-hover/nav:border-primary/40 transition-all duration-500" />
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* CTA Button with Enhanced Effects */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/contact" className="group/cta">
              <Button
                variant="neon"
                size="lg"
                className="relative overflow-hidden transition-all duration-500 group-hover/cta:scale-110 group-hover/cta:shadow-2xl group-hover/cta:shadow-primary/50"
              >
                {/* Shimmer Effect */}
                <span className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000" />
                {/* Pulsing Glow */}
                <span className="absolute inset-0 bg-primary/30 opacity-0 group-hover/cta:opacity-100 blur-2xl animate-pulse transition-opacity duration-500" />
                <span className="relative z-10">Get Quote</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground relative group/menu transition-all duration-300 hover:bg-secondary/30 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu
                className={cn(
                  "absolute inset-0 w-6 h-6 transition-all duration-300",
                  mobileMenuOpen
                    ? "opacity-0 rotate-90 scale-0"
                    : "opacity-100 rotate-0 scale-100"
                )}
              />
              <X
                className={cn(
                  "absolute inset-0 w-6 h-6 transition-all duration-300",
                  mobileMenuOpen
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 -rotate-90 scale-0"
                )}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu with Enhanced Animations */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-500 ease-in-out",
            mobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="py-4 border-t border-border/50">
            <nav className="flex flex-col gap-2">
              {[
                { path: "/", label: "Home", icon: null },
                { path: "/products", label: "Products", icon: Package },
                { path: "/solutions", label: "Solutions", icon: null },
                { path: "/about", label: "About Us", icon: null },
                {
                  path: "/compliance",
                  label: "Compliance & Verification",
                  icon: Shield,
                },
                { path: "/contact", label: "Contact", icon: null },
              ].map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "relative px-4 py-3.5 text-foreground rounded-lg transition-all duration-500",
                    "hover:bg-secondary/50 hover:translate-x-4 hover:shadow-lg hover:shadow-primary/10",
                    "group/mobile border border-transparent hover:border-primary/30 overflow-hidden",
                    isActive(item.path) &&
                      "bg-secondary/30 text-primary border-primary/50",
                    mobileMenuOpen &&
                      "animate-[slideInLeft_0.4s_ease-out_forwards]"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    animationDelay: `${index * 80}ms`,
                  }}
                >
                  {/* Gradient Wave */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover/mobile:opacity-100 transition-opacity duration-500 -translate-x-full group-hover/mobile:translate-x-full" />

                  <span className="flex items-center gap-3 relative z-10">
                    {item.icon && (
                      <item.icon className="w-5 h-5 text-primary transition-all duration-500 group-hover/mobile:scale-125 group-hover/mobile:rotate-12" />
                    )}
                    <span className="font-medium">{item.label}</span>
                  </span>

                  {/* Active Indicator */}
                  {isActive(item.path) && (
                    <>
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary/50 rounded-r-full animate-pulse" />
                    </>
                  )}

                  {/* Hover Glow */}
                  <span className="absolute inset-0 bg-primary/10 rounded-lg scale-x-0 group-hover/mobile:scale-x-100 transition-transform duration-500 origin-left" />
                </Link>
              ))}
              <div className="mt-4 px-4">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block"
                >
                  <Button
                    variant="neon"
                    className="w-full relative overflow-hidden group/btn transition-all duration-500 hover:scale-105"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000" />
                    <span className="relative z-10">Get Quote</span>
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
