import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Cog,
  Zap,
  Shield,
  Globe,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import heroImage from "@/assets/hero-industrial.jpg";

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const trustIndicators = [
    {
      icon: Shield,
      label: "Compliance Ready",
      value: "KYC Verified",
      color: "text-primary",
      delay: 0,
    },
    {
      icon: Globe,
      label: "Global Sourcing",
      value: "Worldwide Delivery",
      color: "text-accent",
      delay: 100,
    },
    {
      icon: Zap,
      label: "Quality Assured",
      value: "ISO Standards",
      color: "text-primary",
      delay: 200,
    },
    {
      icon: Cog,
      label: "Technical Support",
      value: "Expert Consulting",
      color: "text-accent",
      delay: 300,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[95vh] flex items-center overflow-hidden bg-blueprint"
    >
      {/* Animated Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `url(${heroImage})`,
          transform: `translate(${(mousePosition.x - 50) * 0.02}px, ${
            (mousePosition.y - 50) * 0.02
          }px) scale(1.1)`,
        }}
      />

      {/* Multi-layer Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-industrial-black/98 via-industrial-black/85 to-industrial-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/40" />

      {/* Animated Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]"
          style={{
            transform: `translate(${(mousePosition.x - 25) * 0.5}px, ${
              (mousePosition.y - 25) * 0.5
            }px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"
          style={{
            animationDelay: "1s",
            transform: `translate(${(mousePosition.x - 75) * -0.3}px, ${
              (mousePosition.y - 75) * -0.3
            }px)`,
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/10 rounded-full blur-2xl animate-[float_10s_ease-in-out_infinite]"
          style={{
            animationDelay: "2s",
            transform: `translate(${(mousePosition.x - 50) * 0.2}px, ${
              (mousePosition.y - 50) * 0.2
            }px)`,
          }}
        />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_20s_linear_infinite]"
          style={{
            transform: `translate(${(mousePosition.x - 50) * 0.1}px, ${
              (mousePosition.y - 50) * 0.1
            }px)`,
          }}
        />
      </div>

      {/* Animated Geometric Decorations */}
      {/* <div className="absolute top-20 right-10 w-32 h-32 border-2 border-primary/30 rotate-45 hidden lg:block animate-[spin_30s_linear_infinite] group/geo hover:border-primary/60 transition-colors duration-500">
        <div className="absolute inset-2 border border-primary/20" />
        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-primary animate-pulse" />
      </div> */}
      <div className="absolute bottom-20 left-10 w-24 h-24 border-2 border-accent/30 rotate-12 hidden lg:block animate-[spin_20s_linear_infinite_reverse] group/geo hover:border-accent/60 transition-colors duration-500">
        <div className="absolute inset-2 border border-accent/20" />
      </div>
      <div className="absolute top-1/2 right-20 hidden lg:block">
        <Cog className="w-16 h-16 text-primary/30 animate-[spin_25s_linear_infinite] hover:text-primary/50 transition-colors duration-500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-primary/20 rounded-full animate-ping" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full animate-[particleFloat_15s_linear_infinite]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Animated Badge with Glow */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/60 backdrop-blur-md border border-primary/30 mb-10 animate-[slideDown_0.8s_ease-out_forwards] group/badge hover:border-primary/60 hover:bg-secondary/80 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
            style={{ opacity: 0 }}
          >
            <Shield className="w-4 h-4 text-primary animate-pulse group-hover/badge:scale-110 transition-transform duration-300" />
            <span className="text-sm text-muted-foreground group-hover/badge:text-foreground transition-colors duration-300">
              Hong Kong Registered • Compliance Ready
            </span>
            <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover/badge:opacity-100 blur-xl transition-opacity duration-500" />
          </div>

          {/* Main Heading with Advanced Animations */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 leading-tight">
            <span
              className="block text-foreground animate-[slideUpFade_1s_ease-out_forwards] relative inline-block group/line1"
              style={{ opacity: 0 }}
            >
              Industrial Technology.
              {/* Glow Effect */}
              <span className="absolute inset-0 text-primary/20 blur-2xl opacity-0 group-hover/line1:opacity-100 transition-opacity duration-500">
                Industrial Technology.
              </span>
            </span>
            <span
              className="block text-gradient-neon animate-[slideUpFade_1.2s_ease-out_forwards] relative inline-block mt-2 group/line2"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              <span
                className="relative z-10 font-bold"
                style={{
                  textShadow: `
                    0 0 10px hsl(var(--primary) / 0.8),
                    0 0 20px hsl(var(--primary) / 0.6),
                    0 0 30px hsl(var(--primary) / 0.4),
                    0 0 40px hsl(var(--primary) / 0.3),
                    0 2px 4px hsl(0 0% 0% / 0.8),
                    0 4px 8px hsl(0 0% 0% / 0.6)
                  `,
                  filter: "brightness(1.2) contrast(1.1)",
                }}
              >
                Engineered for the Future.
              </span>
              {/* Animated Gradient Overlay - Enhanced for better visibility */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradientShift_3s_ease-in-out_infinite] opacity-100" />
              {/* Enhanced Glow Effect - Always visible for better readability */}
              <span className="absolute inset-0 text-primary/50 blur-2xl opacity-70 group-hover/line2:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none">
                Engineered for the Future.
              </span>
            </span>
          </h1>

          {/* Subheading with Enhanced Visibility and Typewriter Effect */}
          <div
            className="max-w-4xl mx-auto mb-12 animate-[slideUpFade_1.4s_ease-out_forwards] relative"
            style={{ opacity: 0, animationDelay: "0.4s" }}
          >
            {/* Background Blur for Readability */}
            <div className="absolute inset-0 bg-background/40 backdrop-blur-md rounded-2xl -mx-4 -my-3 border border-primary/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-2xl" />

            <p className="relative z-10 text-lg md:text-xl lg:text-2xl font-medium max-w-3xl mx-auto px-6 py-4 leading-relaxed">
              <span className="text-foreground drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Premium industrial machinery, equipment, and technology
                solutions.
              </span>
              <br className="hidden sm:block" />
              <span className="text-foreground/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-semibold">
                Trusted by businesses worldwide for quality, compliance, and
                reliability.
              </span>
            </p>

            {/* Decorative Elements */}
            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-16 bg-primary/50 rounded-full hidden md:block" />
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-1 h-16 bg-accent/50 rounded-full hidden md:block" />
          </div>

          {/* CTA Buttons with Enhanced Animations */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-5 animate-[slideUpFade_1.6s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.6s" }}
          >
            <Link to="/products" className="group/btn1">
              <Button
                variant="neon"
                size="xl"
                className="relative overflow-hidden w-full sm:w-auto px-8 py-6 text-base group-hover/btn1:scale-110 group-hover/btn1:shadow-2xl group-hover/btn1:shadow-primary/50 transition-all duration-500"
              >
                {/* Shimmer Effect */}
                <span className="absolute inset-0 -translate-x-full group-hover/btn1:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000" />
                {/* Pulsing Glow */}
                <span className="absolute inset-0 bg-primary/30 opacity-0 group-hover/btn1:opacity-100 blur-2xl animate-pulse transition-opacity duration-500" />
                <span className="relative z-10 flex items-center gap-2">
                  Browse Products
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn1:translate-x-1" />
                </span>
              </Button>
            </Link>
            <Link to="/contact" className="group/btn2">
              <Button
                variant="hero"
                size="xl"
                className="relative overflow-hidden w-full sm:w-auto px-8 py-6 text-base font-semibold border-2 border-primary/70 bg-background/80 backdrop-blur-sm group-hover/btn2:border-primary group-hover/btn2:bg-primary/20 group-hover/btn2:scale-110 group-hover/btn2:shadow-2xl group-hover/btn2:shadow-primary/40 transition-all duration-500"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover/btn2:opacity-100 blur-xl transition-opacity duration-500" />

                {/* Gradient Wave */}
                <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover/btn2:opacity-100 -translate-x-full group-hover/btn2:translate-x-full transition-all duration-1000" />

                {/* Shimmer Effect */}
                <span className="absolute inset-0 -translate-x-full group-hover/btn2:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000" />

                {/* Pulsing Border */}
                <div className="absolute inset-0 rounded-md border-2 border-primary/50 opacity-0 group-hover/btn2:opacity-100 animate-pulse transition-opacity duration-500" />

                <span className="relative z-10 text-foreground drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] group-hover/btn2:text-primary-foreground transition-colors duration-300">
                  Contact Sales
                </span>

                {/* Icon */}
                <Sparkles className="absolute top-1/2 right-4 -translate-y-1/2 w-5 h-5 text-primary opacity-0 group-hover/btn2:opacity-100 transform translate-x-2 group-hover/btn2:translate-x-0 transition-all duration-500 relative z-10" />
              </Button>
            </Link>
          </div>

          {/* Trust Indicators with Stagger Animations */}
          <div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            style={{
              opacity: 0,
              animation: "slideUpFade 1.8s ease-out forwards",
            }}
          >
            {trustIndicators.map((item, index) => (
              <div
                key={index}
                className="group/trust relative glass-card p-5 md:p-6 rounded-xl hud-border hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 animate-[slideUpFade_1s_ease-out_forwards]"
                style={{
                  opacity: 0,
                  animationDelay: `${0.8 + item.delay / 1000}s`,
                }}
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/0 opacity-0 group-hover/trust:opacity-100 rounded-xl transition-opacity duration-500" />

                {/* Icon with 3D Effect */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover/trust:opacity-100 transition-opacity duration-500" />
                  <item.icon
                    className={`w-8 h-8 md:w-10 md:h-10 ${item.color} mx-auto transition-all duration-500 group-hover/trust:scale-125 group-hover/trust:rotate-12 relative z-10`}
                  />
                  {/* Rotating Ring */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-primary/20 rounded-full opacity-0 group-hover/trust:opacity-100 group-hover/trust:animate-[spin_3s_linear_infinite] transition-opacity duration-500" />
                </div>

                {/* Label */}
                <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider mb-2 group-hover/trust:text-foreground transition-colors duration-300 relative z-10">
                  {item.label}
                </div>

                {/* Value */}
                <div className="text-sm md:text-base font-semibold text-foreground group-hover/trust:text-primary transition-colors duration-300 relative z-10">
                  {item.value}
                </div>

                {/* Hover Arrow */}
                <TrendingUp className="absolute top-3 right-3 w-4 h-4 text-primary opacity-0 group-hover/trust:opacity-100 transform translate-x-2 -translate-y-2 group-hover/trust:translate-x-0 group-hover/trust:translate-y-0 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient with Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent" />
    </section>
  );
};

export default HeroSection;
