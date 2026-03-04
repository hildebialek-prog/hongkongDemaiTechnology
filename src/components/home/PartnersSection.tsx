import { Building2, Globe, Award, Shield } from "lucide-react";

const partners = [
  {
    name: "Global Manufacturing",
    category: "Manufacturing Partner",
    icon: Building2,
    region: "Asia-Pacific",
  },
  {
    name: "Industrial Solutions",
    category: "Technology Partner",
    icon: Globe,
    region: "Worldwide",
  },
  {
    name: "Quality Assurance Corp",
    category: "Certification Partner",
    icon: Award,
    region: "International",
  },
  {
    name: "Compliance Services",
    category: "Regulatory Partner",
    icon: Shield,
    region: "Global",
  },
];

const PartnersSection = () => {
  return (
    <section className="py-20 md:py-28 bg-industrial-charcoal relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-blueprint opacity-20" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_25s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted <span className="text-gradient-neon">Partners</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Working with leading companies worldwide to deliver exceptional
            industrial solutions
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => {
            const IconComponent = partner.icon;
            return (
              <div
                key={index}
                className="group/partner relative glass-card p-8 rounded-xl text-center border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{
                  opacity: 0,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/partner:opacity-100 rounded-xl transition-opacity duration-500" />

                {/* Icon Container */}
                <div className="relative w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover/partner:scale-110 transition-transform duration-500">
                  {/* Rotating Ring */}
                  <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/partner:opacity-100 transition-opacity duration-500" />
                  <IconComponent className="w-10 h-10 text-primary relative z-10 group-hover/partner:rotate-12 transition-transform duration-300" />
                  {/* Glow */}
                  <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/partner:opacity-100 animate-pulse transition-opacity duration-500" />
                </div>

                {/* Partner Name */}
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover/partner:text-primary transition-colors duration-300 relative z-10">
                  {partner.name}
                </h3>

                {/* Category */}
                <p className="text-sm text-muted-foreground mb-2 group-hover/partner:text-foreground transition-colors duration-300 relative z-10">
                  {partner.category}
                </p>

                {/* Region */}
                <p className="text-xs text-muted-foreground group-hover/partner:text-foreground transition-colors duration-300 relative z-10">
                  {partner.region}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Statement */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/30">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Verified Partnerships • Global Network • Trusted Suppliers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
