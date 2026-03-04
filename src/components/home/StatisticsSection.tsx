import {
  Globe,
  Award,
  Package,
  Shield,
  Zap,
  Rocket,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  {
    icon: Package,
    label: "Products Available",
    value: 1000,
    suffix: "+",
    description: "Comprehensive catalog",
    color: "from-primary/20 to-primary/5",
    delay: 0,
  },
  {
    icon: Globe,
    label: "Global Reach Ready",
    value: 100,
    suffix: "%",
    description: "Worldwide delivery capability",
    color: "from-accent/20 to-accent/5",
    delay: 100,
  },
  {
    icon: Shield,
    label: "Compliance Ready",
    value: 100,
    suffix: "%",
    description: "Full documentation provided",
    color: "from-primary/20 to-primary/5",
    delay: 200,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: 24,
    suffix: "h",
    description: "Fast inquiry response",
    color: "from-accent/20 to-accent/5",
    delay: 300,
  },
  {
    icon: Award,
    label: "Quality Standards",
    value: 100,
    suffix: "%",
    description: "ISO & international certified",
    color: "from-primary/20 to-primary/5",
    delay: 400,
  },
  {
    icon: Rocket,
    label: "Founded",
    value: 2025,
    suffix: "",
    description: "Innovation from day one",
    color: "from-accent/20 to-accent/5",
    delay: 500,
  },
];

const StatisticsSection = () => {
  const [countedValues, setCountedValues] = useState<Record<number, number>>(
    {}
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            stats.forEach((stat, index) => {
              const animateValue = (
                start: number,
                end: number,
                duration: number,
                statIndex: number
              ) => {
                const startTime = performance.now() + stat.delay;
                const isFloat = end % 1 !== 0;
                const isYear = end > 1000; // For year values like 2025

                const animate = (currentTime: number) => {
                  const elapsed = currentTime - startTime;
                  if (elapsed < 0) {
                    requestAnimationFrame(animate);
                    return;
                  }

                  const progress = Math.min(elapsed / duration, 1);
                  const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                  const current = start + (end - start) * easeOutQuart;

                  setCountedValues((prev) => ({
                    ...prev,
                    [statIndex]: isYear
                      ? Math.floor(current)
                      : isFloat
                      ? parseFloat(current.toFixed(1))
                      : Math.floor(current),
                  }));

                  if (progress < 1) {
                    requestAnimationFrame(animate);
                  }
                };
                requestAnimationFrame(animate);
              };

              // Skip animation for year values (2025)
              if (stat.value > 1000) {
                setCountedValues((prev) => ({
                  ...prev,
                  [index]: stat.value,
                }));
              } else {
                setTimeout(() => {
                  animateValue(0, stat.value, 2000, index);
                }, stat.delay);
              }
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("statistics-section");
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <section
      id="statistics-section"
      className="py-20 md:py-28 bg-industrial-charcoal relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-blueprint opacity-20" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_25s_linear_infinite]" />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]" />
      <div
        className="absolute bottom-20 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Rocket className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Commitment
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Built for <span className="text-gradient-neon">Excellence</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Founded in 2025 with a vision to deliver premium industrial
            solutions worldwide—quality, compliance, and innovation from day one
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const isYear = stat.value > 1000;
            const displayValue = isYear
              ? stat.value
              : countedValues[index] ?? 0;

            return (
              <div
                key={index}
                className="group/stat relative glass-card p-6 rounded-xl text-center border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{
                  opacity: 0,
                  animationDelay: `${stat.delay / 1000}s`,
                }}
              >
                {/* Animated Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover/stat:opacity-100 rounded-xl transition-opacity duration-500`}
                />

                {/* Icon Container */}
                <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover/stat:scale-110 transition-transform duration-500">
                  {/* Rotating Ring */}
                  <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500" />
                  <IconComponent className="w-8 h-8 text-primary relative z-10 group-hover/stat:rotate-12 transition-transform duration-300" />
                  {/* Glow */}
                  <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/stat:opacity-100 animate-pulse transition-opacity duration-500" />
                </div>

                {/* Value */}
                <div className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 group-hover/stat:text-primary transition-colors duration-300 relative z-10">
                  {displayValue}
                  {stat.suffix && (
                    <span className="text-lg md:text-xl text-muted-foreground">
                      {stat.suffix}
                    </span>
                  )}
                </div>

                {/* Label */}
                <div className="text-xs md:text-sm font-semibold text-foreground mb-1 group-hover/stat:text-primary transition-colors duration-300 relative z-10">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="text-xs text-muted-foreground group-hover/stat:text-foreground/70 transition-colors duration-300 relative z-10">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
