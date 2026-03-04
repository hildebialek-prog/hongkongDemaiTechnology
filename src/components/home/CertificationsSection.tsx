import {
  Award,
  Shield,
  CheckCircle2,
  FileCheck,
  Globe,
  Zap,
} from "lucide-react";

const certifications = [
  {
    icon: Shield,
    title: "ISO 9001:2015",
    description: "Quality Management Systems",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: CheckCircle2,
    title: "Compliance Ready",
    description: "Full KYC & Bank Verification Documentation",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: FileCheck,
    title: "Certified Suppliers",
    description: "Verified Global Manufacturing Partners",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Globe,
    title: "International Standards",
    description: "CE, FCC, RoHS Compliant Products",
    color: "from-accent/20 to-accent/5",
  },
];

const CertificationsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-industrial-charcoal relative overflow-hidden">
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
            <Award className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Certifications & Compliance
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Quality <span className="text-gradient-neon">Assurance</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Committed to the highest standards of quality, compliance, and
            regulatory adherence
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {certifications.map((cert, index) => {
            const IconComponent = cert.icon;
            return (
              <div
                key={index}
                className="group/cert relative glass-card p-8 rounded-xl text-center border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{
                  opacity: 0,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Animated Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover/cert:opacity-100 rounded-xl transition-opacity duration-500`}
                />

                {/* Icon Container */}
                <div className="relative w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover/cert:scale-110 transition-transform duration-500">
                  {/* Rotating Ring */}
                  <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/cert:opacity-100 transition-opacity duration-500" />
                  <IconComponent className="w-10 h-10 text-primary relative z-10 group-hover/cert:rotate-12 transition-transform duration-300" />
                  {/* Glow */}
                  <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/cert:opacity-100 animate-pulse transition-opacity duration-500" />
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover/cert:text-primary transition-colors duration-300 relative z-10">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground group-hover/cert:text-foreground transition-colors duration-300 relative z-10">
                  {cert.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Statement */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-card p-8 md:p-12 rounded-2xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/trust">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover/trust:opacity-100 rounded-2xl transition-opacity duration-500" />

            {/* Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover/trust:opacity-100 rounded-2xl transition-opacity duration-500" />

            <div className="relative z-10 text-center">
              {/* Icon */}
              <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover/trust:scale-110 transition-transform duration-500">
                <Zap className="w-8 h-8 text-primary relative z-10 group-hover/trust:rotate-12 transition-transform duration-300" />
                <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/trust:opacity-100 animate-pulse transition-opacity duration-500" />
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover/trust:text-primary transition-colors duration-300">
                Verified & Trusted
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed group-hover/trust:text-foreground transition-colors duration-300 max-w-2xl mx-auto">
                All our products and services are backed by comprehensive
                documentation, quality certifications, and compliance
                verification. We provide complete transparency to support your
                business requirements and regulatory needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
