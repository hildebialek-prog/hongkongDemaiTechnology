import {
  Search,
  FileText,
  CheckCircle2,
  Truck,
  Headphones,
  Sparkles,
  Zap,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Browse & Select",
    description:
      "Explore our comprehensive catalog of industrial equipment. Use our advanced filters to find exactly what you need.",
    color: "from-primary/20 to-primary/5",
    accentColor: "primary",
    details: "1000+ Products • Advanced Filters • Detailed Specs",
  },
  {
    number: "02",
    icon: FileText,
    title: "Request Quote",
    description:
      "Submit your requirements and receive a detailed quotation with specifications, pricing, and delivery timeline.",
    color: "from-accent/20 to-accent/5",
    accentColor: "accent",
    details: "24h Response • Custom Pricing • Fast Quotes",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Review & Approve",
    description:
      "Review all documentation, compliance certificates, and technical specifications. Our team is ready to answer any questions.",
    color: "from-primary/20 to-primary/5",
    accentColor: "primary",
    details: "Full Documentation • Compliance Ready • Expert Support",
  },
  {
    number: "04",
    icon: Truck,
    title: "Secure Shipping",
    description:
      "We handle all logistics, customs documentation, and secure packaging. Track your shipment every step of the way.",
    color: "from-accent/20 to-accent/5",
    accentColor: "accent",
    details: "Global Delivery • Tracked Shipping • Secure Packaging",
  },
  {
    number: "05",
    icon: Headphones,
    title: "Ongoing Support",
    description:
      "Receive installation guidance, technical support, and after-sales service. We're here to ensure your success.",
    color: "from-primary/20 to-primary/5",
    accentColor: "primary",
    details: "Installation Guide • Technical Support • After-Sales Service",
  },
];

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden bg-industrial-charcoal"
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-blueprint opacity-10" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[gridMove_20s_linear_infinite]" />
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]" />
      <div
        className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"
        style={{ animationDelay: "1s" }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full animate-[particleFloat_20s_linear_infinite]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 mb-6 animate-[slideDown_0.8s_ease-out_forwards]">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Process
            </span>
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How It <span className="text-gradient-neon">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A streamlined, transparent process from inquiry to delivery—designed
            for efficiency and your peace of mind
          </p>
        </div>

        {/* Process Timeline - Enhanced Design */}
        <div className="max-w-7xl mx-auto">
          {/* Desktop: Advanced Horizontal Timeline */}
          <div className="hidden lg:block relative">
            {/* Animated Progress Track */}
            <div className="absolute top-28 left-0 right-0 h-1.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 rounded-full overflow-hidden">
              {/* Animated Progress Bar */}
              <div
                className={`h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full transition-all duration-1000 ${
                  isVisible ? "w-full" : "w-0"
                }`}
                style={{
                  backgroundSize: "200% 100%",
                  animation: isVisible
                    ? "gradientShift 3s ease-in-out infinite"
                    : "none",
                }}
              >
                {/* Moving Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[wave_3s_ease-in-out_infinite]" />
              </div>
            </div>

            {/* Steps Container */}
            <div className="relative flex items-stretch justify-between pt-8 gap-4">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                const isActive = activeStep === index;
                const isHovered = hoveredStep === index;
                const isPast =
                  isVisible && activeStep !== null && activeStep > index;

                return (
                  <div
                    key={index}
                    className="flex-1 flex flex-col items-center group/step"
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onClick={() => setActiveStep(index)}
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? "translateY(0)"
                        : "translateY(40px)",
                      transition: `all 0.8s ease-out ${index * 0.15}s`,
                    }}
                  >
                    {/* Step Card - 3D Enhanced */}
                    <div
                      className={`relative glass-card p-8 rounded-2xl border-2 transition-all duration-500 w-full max-w-[300px] cursor-pointer transform-gpu flex flex-col ${
                        isHovered || isActive
                          ? "scale-110 -translate-y-4 border-primary/60 shadow-2xl shadow-primary/30"
                          : "border-border/50 hover:border-primary/40 hover:scale-105 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20"
                      }`}
                      style={{
                        transformStyle: "preserve-3d",
                        minHeight: "400px",
                      }}
                    >
                      {/* Multi-layer Animated Background */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${
                          step.color
                        } rounded-2xl transition-opacity duration-500 ${
                          isHovered || isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* Animated Pattern Overlay */}
                      <div
                        className={`absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.05)_1px,transparent_1px)] bg-[size:20px_20px] rounded-2xl transition-opacity duration-500 ${
                          isHovered || isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* Glowing Border Effect */}
                      <div
                        className={`absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl opacity-0 blur-sm transition-opacity duration-500 ${
                          isHovered || isActive ? "opacity-50" : ""
                        }`}
                      />

                      {/* Step Number Badge - Enhanced */}
                      <div
                        className={`absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center border-4 border-background shadow-2xl transition-all duration-500 ${
                          isHovered || isActive || isPast
                            ? "bg-gradient-to-br from-primary to-accent scale-110"
                            : "bg-gradient-to-br from-primary/80 to-accent/80 scale-100"
                        }`}
                      >
                        {/* Rotating Ring */}
                        {(isHovered || isActive) && (
                          <div className="absolute inset-0 border-2 border-primary/50 rounded-full animate-[spin_3s_linear_infinite]" />
                        )}

                        {/* Pulsing Glow */}
                        {(isHovered || isActive) && (
                          <div className="absolute inset-0 bg-primary/40 rounded-full animate-ping" />
                        )}

                        <span className="font-display font-bold text-base text-primary-foreground relative z-10">
                          {step.number}
                        </span>
                      </div>

                      {/* Icon Container - Enhanced 3D */}
                      <div
                        className={`relative w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 mt-6 transition-all duration-500 ${
                          isHovered || isActive
                            ? "scale-125 rotate-6 bg-gradient-to-br from-primary/30 to-accent/30"
                            : "scale-100 rotate-0 bg-gradient-to-br from-primary/20 to-accent/20"
                        }`}
                      >
                        {/* Rotating Rings */}
                        <div
                          className={`absolute inset-0 border-2 rounded-2xl transition-opacity duration-500 ${
                            isHovered || isActive
                              ? "border-primary/50 opacity-100 animate-[spin_4s_linear_infinite]"
                              : "border-primary/30 opacity-0"
                          }`}
                        />
                        <div
                          className={`absolute inset-2 border rounded-xl transition-opacity duration-500 ${
                            isHovered || isActive
                              ? "border-accent/40 opacity-100 animate-[spin_3s_linear_infinite_reverse]"
                              : "border-accent/20 opacity-0"
                          }`}
                        />

                        {/* Icon */}
                        <IconComponent
                          className={`w-10 h-10 text-primary transition-all duration-500 relative z-10 ${
                            isHovered || isActive ? "rotate-12 scale-110" : ""
                          }`}
                        />

                        {/* Glow Effect */}
                        <div
                          className={`absolute inset-0 bg-primary/40 rounded-2xl blur-xl transition-opacity duration-500 ${
                            isHovered || isActive
                              ? "opacity-100 animate-pulse"
                              : "opacity-0"
                          }`}
                        />
                      </div>

                      {/* Content */}
                      <div className="relative z-10 flex flex-col flex-1">
                        <h3
                          className={`font-display text-xl font-semibold text-foreground mb-3 text-center transition-colors duration-300 ${
                            isHovered || isActive ? "text-primary" : ""
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`text-sm text-muted-foreground text-center mb-4 leading-relaxed flex-1 transition-colors duration-300 ${
                            isHovered || isActive ? "text-foreground/90" : ""
                          }`}
                        >
                          {step.description}
                        </p>

                        {/* Additional Details - Expand on Hover */}
                        <div
                          className={`overflow-hidden transition-all duration-500 flex-shrink-0 ${
                            isHovered || isActive
                              ? "max-h-20 opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          <div className="pt-3 border-t border-border/50">
                            <p className="text-xs text-muted-foreground text-center font-medium">
                              {step.details}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Corner Accents */}
                      <div
                        className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-tr-2xl transition-opacity duration-500 ${
                          isHovered || isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div
                        className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/10 to-transparent rounded-bl-2xl transition-opacity duration-500 ${
                          isHovered || isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </div>

                    {/* Animated Connector Arrow */}
                    {index < steps.length - 1 && (
                      <div className="absolute top-28 left-full transform -translate-x-1/2 z-10">
                        <div
                          className={`w-16 h-1.5 bg-gradient-to-r transition-all duration-500 ${
                            isVisible
                              ? `from-primary via-accent to-primary`
                              : `from-transparent to-transparent`
                          }`}
                          style={{
                            clipPath:
                              "polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)",
                          }}
                        >
                          {/* Animated Pulse */}
                          <div className="absolute inset-0 bg-primary/50 animate-pulse" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet: Enhanced Vertical Timeline */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isActive = activeStep === index;
              const isHovered = hoveredStep === index;

              return (
                <div
                  key={index}
                  className="relative group/step"
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onClick={() =>
                    setActiveStep(activeStep === index ? null : index)
                  }
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? "translateX(0)"
                      : "translateX(-40px)",
                    transition: `all 0.8s ease-out ${index * 0.15}s`,
                  }}
                >
                  {/* Connecting Line (Mobile) */}
                  {index < steps.length - 1 && (
                    <div className="absolute top-36 left-8 w-0.5 h-full bg-gradient-to-b from-primary/30 via-primary/60 to-primary/30">
                      {/* Animated Progress */}
                      <div
                        className={`h-full bg-gradient-to-b from-primary to-accent transition-all duration-1000 ${
                          isVisible ? "h-full" : "h-0"
                        }`}
                      />
                    </div>
                  )}

                  <div className="relative flex gap-6">
                    {/* Step Icon & Number */}
                    <div className="flex-shrink-0 relative">
                      <div
                        className={`relative w-20 h-20 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${
                          isHovered || isActive
                            ? "border-primary/60 bg-gradient-to-br from-primary/30 to-accent/30 scale-110"
                            : "border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20"
                        }`}
                      >
                        {/* Rotating Rings */}
                        {(isHovered || isActive) && (
                          <>
                            <div className="absolute inset-0 border-2 border-primary/50 rounded-2xl animate-[spin_4s_linear_infinite]" />
                            <div className="absolute inset-2 border border-accent/40 rounded-xl animate-[spin_3s_linear_infinite_reverse]" />
                          </>
                        )}

                        <IconComponent
                          className={`w-10 h-10 text-primary relative z-10 transition-all duration-500 ${
                            isHovered || isActive ? "rotate-12 scale-110" : ""
                          }`}
                        />

                        {/* Glow */}
                        {(isHovered || isActive) && (
                          <div className="absolute inset-0 bg-primary/40 rounded-2xl blur-xl animate-pulse" />
                        )}
                      </div>

                      {/* Step Number Badge */}
                      <div
                        className={`absolute -top-2 -left-2 w-10 h-10 rounded-full flex items-center justify-center border-2 border-background transition-all duration-500 ${
                          isHovered || isActive
                            ? "bg-gradient-to-br from-primary to-accent scale-110 shadow-lg"
                            : "bg-gradient-to-br from-primary/80 to-accent/80"
                        }`}
                      >
                        {(isHovered || isActive) && (
                          <div className="absolute inset-0 bg-primary/40 rounded-full animate-ping" />
                        )}
                        <span className="font-display font-bold text-xs text-primary-foreground relative z-10">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Content Card */}
                    <div
                      className={`flex-1 glass-card p-6 rounded-2xl border-2 transition-all duration-500 ${
                        isHovered || isActive
                          ? "border-primary/60 shadow-xl shadow-primary/20 scale-105"
                          : "border-border/50"
                      }`}
                    >
                      {/* Animated Background */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${
                          step.color
                        } rounded-2xl transition-opacity duration-500 ${
                          isHovered || isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <h3
                        className={`font-display text-lg font-semibold text-foreground mb-2 transition-colors duration-300 relative z-10 ${
                          isHovered || isActive ? "text-primary" : ""
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-sm text-muted-foreground mb-3 leading-relaxed transition-colors duration-300 relative z-10 ${
                          isHovered || isActive ? "text-foreground/90" : ""
                        }`}
                      >
                        {step.description}
                      </p>

                      {/* Expandable Details */}
                      <div
                        className={`overflow-hidden transition-all duration-500 relative z-10 ${
                          isActive
                            ? "max-h-24 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pt-3 border-t border-border/50">
                          <p className="text-xs text-muted-foreground font-medium">
                            {step.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center animate-[slideUpFade_0.8s_ease-out_forwards]">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/30">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Ready to start? Contact us for a personalized quote
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
