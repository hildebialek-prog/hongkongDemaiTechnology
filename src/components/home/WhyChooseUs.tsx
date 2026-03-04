import {
  Shield,
  BadgeCheck,
  Star,
  Network,
  LifeBuoy,
  ClipboardCheck,
  PackageCheck,
  Factory,
  Navigation,
  BookOpen,
  Verified,
  Sparkles,
  Trophy,
  Landmark,
  LocateFixed,
  ScrollText,
  FileCheck,
  Gem,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Compliance Ready",
    description:
      "Full documentation for bank verification, KYC compliance, and regulatory requirements.",
  },
  {
    icon: Star,
    title: "Quality Assured",
    description:
      "All products meet international quality standards with comprehensive warranties.",
  },
  {
    icon: Network,
    title: "Global Sourcing",
    description:
      "Access to worldwide suppliers with optimized logistics and competitive pricing.",
  },
  {
    icon: LifeBuoy,
    title: "Technical Support",
    description:
      "Expert consulting and after-sales support for all industrial equipment.",
  },
  {
    icon: ClipboardCheck,
    title: "Complete Documentation",
    description:
      "Technical specifications, certifications, and compliance documents provided.",
  },
  {
    icon: PackageCheck,
    title: "Reliable Delivery",
    description:
      "Secure packaging and tracked international shipping to your destination.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-industrial-charcoal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-blueprint opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose <span className="text-gradient-neon">DEMAI</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by businesses worldwide for industrial equipment procurement
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Statement - Redesigned */}
        <div className="mt-20 relative">
          {/* Animated Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl blur-3xl opacity-50 animate-pulse" />

          <div className="relative glass-card hud-border rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/trust">
            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px] animate-[gridMove_15s_linear_infinite]" />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover/trust:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 p-8 md:p-12">
              {/* Header Section with Icons */}
              <div className="flex flex-col items-center justify-center mb-8 animate-[slideDown_0.8s_ease-out_forwards]">
                <div className="relative mb-6">
                  {/* Rotating Shield Ring */}
                  <div className="absolute inset-0 border-4 border-primary/30 rounded-full animate-[spin_20s_linear_infinite]" />
                  <div className="absolute inset-2 border-2 border-accent/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

                  {/* Main Verified Badge Icon */}
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center backdrop-blur-sm border-2 border-primary/30 group-hover/trust:border-primary/60 transition-all duration-500 group-hover/trust:scale-110">
                    <Verified className="w-10 h-10 text-primary relative z-10 group-hover/trust:scale-110 transition-transform duration-300" />
                    {/* Pulsing Glow */}
                    <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping opacity-75" />
                  </div>

                  {/* Gems around Verified Badge */}
                  <Gem className="absolute -top-2 -right-2 w-5 h-5 text-primary animate-pulse opacity-0 group-hover/trust:opacity-100 transition-opacity duration-500" />
                  <Gem
                    className="absolute -bottom-2 -left-2 w-4 h-4 text-accent animate-pulse opacity-0 group-hover/trust:opacity-100 transition-opacity duration-500"
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>

                <div className="text-center">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover/trust:text-primary transition-colors duration-300">
                    Compliance & Trust
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <FileCheck className="w-4 h-4 text-primary" />
                    <span>Verified Business Entity</span>
                  </div>
                </div>
              </div>

              {/* Company Information Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Company Name Card */}
                <div
                  className="group/card relative p-6 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 animate-[slideUpFade_1s_ease-out_forwards]"
                  style={{ opacity: 0, animationDelay: "0.2s" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-transparent opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <Landmark className="w-6 h-6 text-primary group-hover/card:scale-110 transition-transform duration-300" />
                      <Trophy className="w-5 h-5 text-accent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 group-hover/card:text-foreground transition-colors">
                      Company Name
                    </div>
                    <div className="font-display text-base font-bold text-foreground group-hover/card:text-primary transition-colors">
                      Hong Kong Demai Technology Co., Ltd.
                    </div>
                  </div>
                </div>

                {/* Address Card */}
                <div
                  className="group/card relative p-6 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 animate-[slideUpFade_1s_ease-out_forwards]"
                  style={{ opacity: 0, animationDelay: "0.4s" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-transparent opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <LocateFixed className="w-6 h-6 text-primary group-hover/card:scale-110 transition-transform duration-300" />
                      <Verified className="w-5 h-5 text-accent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 group-hover/card:text-foreground transition-colors">
                      Registered Address
                    </div>
                    <div className="text-sm text-foreground/90 group-hover/card:text-foreground transition-colors leading-relaxed">
                      Room 1502, Yi Shi Commercial Building, 253–261 Hennessy
                      Road, Wan Chai, Hong Kong
                    </div>
                  </div>
                </div>

                {/* Documentation Card */}
                <div
                  className="group/card relative p-6 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 animate-[slideUpFade_1s_ease-out_forwards]"
                  style={{ opacity: 0, animationDelay: "0.6s" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-transparent opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <ScrollText className="w-6 h-6 text-primary group-hover/card:scale-110 transition-transform duration-300" />
                      <FileCheck className="w-5 h-5 text-accent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 group-hover/card:text-foreground transition-colors">
                      Documentation
                    </div>
                    <div className="text-sm text-foreground/90 group-hover/card:text-foreground transition-colors">
                      Full business registration and compliance documentation
                      available upon request
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Statement */}
              <div
                className="relative pt-8 border-t border-border/50 animate-[slideUpFade_1s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: "0.8s" }}
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                    <Zap className="w-4 h-4 text-primary animate-pulse" />
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      Operating in Industrial Machinery Sector
                    </span>
                    <Zap
                      className="w-4 h-4 text-primary animate-pulse"
                      style={{ animationDelay: "0.5s" }}
                    />
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                </div>

                <p className="text-sm md:text-base text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  <span className="font-semibold text-foreground">
                    Trusted Partner for Global Industrial Procurement
                  </span>{" "}
                  — We provide comprehensive industrial machinery solutions with
                  complete transparency, regulatory compliance, and professional
                  documentation to support your business needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
