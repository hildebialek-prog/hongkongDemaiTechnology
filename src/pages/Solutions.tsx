import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Package,
  Users,
  Wrench,
  ArrowRight,
  CheckCircle,
  Search,
  FileText,
  Truck,
  Shield,
  Star,
  Zap,
  Rocket,
  TrendingUp,
  Target,
  Award,
} from "lucide-react";

const solutions = [
  {
    icon: Package,
    title: "Industrial Procurement",
    description:
      "Streamlined sourcing and procurement of industrial machinery and equipment from verified global suppliers.",
    features: [
      "Access to 500+ verified manufacturers",
      "Quality inspection before shipment",
      "Competitive bulk pricing",
      "Complete documentation and certificates",
    ],
  },
  {
    icon: Wrench,
    title: "OEM/ODM Sourcing",
    description:
      "Custom manufacturing solutions tailored to your specifications with reliable production partners.",
    features: [
      "Custom design and engineering support",
      "Sample production and approval process",
      "Scalable manufacturing capacity",
      "Quality control at every stage",
    ],
  },
  {
    icon: Users,
    title: "Technical Consulting",
    description:
      "Expert guidance on equipment selection, system integration, and technical specifications.",
    features: [
      "Equipment selection expertise",
      "Technical specification review",
      "Integration planning support",
      "Installation guidance",
    ],
  },
];

const processSteps = [
  {
    icon: Search,
    title: "Requirements Analysis",
    description: "We understand your specific needs and specifications",
  },
  {
    icon: FileText,
    title: "Supplier Matching",
    description: "Connect with verified manufacturers and suppliers",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Inspection and verification before shipment",
  },
  {
    icon: Truck,
    title: "Delivery & Support",
    description: "Secure logistics and ongoing technical support",
  },
];

const Solutions = () => {
  return (
    <Layout>
      {/* Hero Section - Redesigned */}
      <section className="relative py-24 md:py-32 bg-industrial-charcoal border-b border-border overflow-hidden">
        {/* Animated Background Effects */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_25s_linear_infinite]" />
        </div>
        <div className="absolute inset-0 bg-blueprint opacity-20" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        {/* Floating Orbs */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]" />
        <div
          className="absolute bottom-20 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"
          style={{ animationDelay: "1s" }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.1s" }}
            >
              <Rocket className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">
                Comprehensive Solutions
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              Industrial{" "}
              <span className="relative inline-block text-gradient-neon">
                Solutions
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[gradientShift_3s_ease_infinite]" />
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.3s" }}
            >
              Comprehensive procurement, sourcing, and consulting services for
              your industrial equipment needs. Trusted by businesses worldwide
              for quality, compliance, and reliability.
            </p>

            {/* Stats */}
            <div
              className="flex flex-wrap gap-6 mt-10 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.4s" }}
            >
              {[
                { label: "Verified Suppliers", value: "500+" },
                { label: "Projects Completed", value: "1000+" },
                { label: "Countries Served", value: "50+" },
              ].map((stat, index) => (
                <div key={index} className="group/stat">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1 group-hover/stat:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground group-hover/stat:text-foreground transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid - Redesigned */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div
            className="text-center mb-16 animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-gradient-neon">Solutions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Tailored services designed to meet your industrial procurement
              needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group/card relative glass-card p-8 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: `${0.2 + index * 0.1}s` }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500" />

                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/card:scale-110 transition-transform duration-500">
                    {/* Rotating Ring */}
                    <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                    <solution.icon className="w-8 h-8 text-primary relative z-10 group-hover/card:rotate-12 transition-transform duration-300" />
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/card:opacity-100 animate-pulse transition-opacity duration-500" />
                  </div>
                  {/* Star Icon - Creative & Unique */}
                  <div className="absolute -top-2 -right-2 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">
                    <div className="relative">
                      {/* Rotating Star Ring */}
                      <div
                        className="absolute inset-0 border border-primary/60 rounded-full animate-[spin_3s_linear_infinite]"
                        style={{
                          width: "20px",
                          height: "20px",
                          top: "-2px",
                          left: "-2px",
                        }}
                      />
                      <Star className="w-5 h-5 text-primary relative z-10 animate-pulse fill-primary/20" />
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-primary/30 rounded-full blur-sm animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl font-bold text-foreground mb-4 group-hover/card:text-primary transition-colors duration-300 relative z-10">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed relative z-10 group-hover/card:text-foreground transition-colors duration-300">
                  {solution.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3 relative z-10">
                  {solution.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm group/feature animate-[slideUpFade_0.5s_ease-out_forwards]"
                      style={{
                        opacity: 0,
                        animationDelay: `${0.4 + index * 0.1 + i * 0.05}s`,
                      }}
                    >
                      <div className="relative mt-0.5 flex-shrink-0">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-sm opacity-0 group-hover/feature:opacity-100 transition-opacity duration-300" />
                        <CheckCircle className="w-5 h-5 text-primary relative z-10 group-hover/feature:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="text-muted-foreground group-hover/feature:text-foreground transition-colors duration-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Border Animation */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Redesigned */}
      <section className="py-20 md:py-28 bg-industrial-charcoal relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[gridMove_20s_linear_infinite]" />
        </div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div
            className="text-center mb-16 animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-gradient-neon">Process</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              A streamlined approach to industrial procurement and sourcing
            </p>
          </div>

          {/* Process Timeline */}
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 transform -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="relative group/step animate-[slideUpFade_0.8s_ease-out_forwards]"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.2 + index * 0.1}s`,
                  }}
                >
                  {/* Step Card */}
                  <div className="relative glass-card p-8 rounded-xl text-center h-full border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20">
                    {/* Animated Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/step:opacity-100 rounded-xl transition-opacity duration-500" />

                    {/* Step Number Badge */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center border-4 border-industrial-charcoal shadow-lg group-hover/step:scale-110 transition-transform duration-300">
                        <span className="font-display text-sm font-bold text-primary-foreground">
                          {index + 1}
                        </span>
                        {/* Pulsing Ring */}
                        <div className="absolute inset-0 border-2 border-primary/50 rounded-full animate-ping opacity-0 group-hover/step:opacity-100" />
                      </div>
                    </div>

                    {/* Icon Container */}
                    <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 mt-4 group-hover/step:scale-110 transition-transform duration-500">
                      {/* Rotating Rings */}
                      <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_8s_linear_infinite] opacity-0 group-hover/step:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-2 border border-accent/30 rounded-full animate-[spin_6s_linear_infinite_reverse] opacity-0 group-hover/step:opacity-100 transition-opacity duration-500" />
                      <step.icon className="w-8 h-8 text-primary relative z-10 group-hover/step:rotate-12 transition-transform duration-300" />
                      {/* Glow */}
                      <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl opacity-0 group-hover/step:opacity-100 animate-pulse transition-opacity duration-500" />
                    </div>

                    {/* Content */}
                    <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover/step:text-primary transition-colors duration-300 relative z-10">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover/step:text-foreground transition-colors duration-300 relative z-10">
                      {step.description}
                    </p>

                    {/* Bottom Border */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover/step:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Arrow Connector (Desktop) */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-pulse" />
                        <ArrowRight className="w-8 h-8 text-primary relative z-10 group-hover/step:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Redesigned */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <div
            className="relative glass-card p-12 md:p-16 rounded-2xl text-center hud-border border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/cta animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover/cta:opacity-100 rounded-2xl transition-opacity duration-500" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:25px_25px] opacity-0 group-hover/cta:opacity-100 rounded-2xl transition-opacity duration-500" />

            {/* Floating Elements - Creative Icons */}
            <div className="absolute top-6 left-6 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-500">
              <div className="relative">
                {/* Rotating Target Rings */}
                <div
                  className="absolute inset-0 border-2 border-primary/40 rounded-full animate-[spin_4s_linear_infinite]"
                  style={{
                    width: "28px",
                    height: "28px",
                    top: "-2px",
                    left: "-2px",
                  }}
                />
                <div
                  className="absolute inset-0 border border-primary/30 rounded-full animate-[spin_3s_linear_infinite_reverse]"
                  style={{
                    width: "20px",
                    height: "20px",
                    top: "2px",
                    left: "2px",
                  }}
                />
                <Target className="w-6 h-6 text-primary relative z-10 animate-pulse" />
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-pulse" />
              </div>
            </div>
            <div
              className="absolute top-6 right-6 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-500"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="relative">
                {/* Rotating Award Ring */}
                <div
                  className="absolute inset-0 border border-accent/40 rounded-full animate-[spin_5s_linear_infinite]"
                  style={{
                    width: "24px",
                    height: "24px",
                    top: "-2px",
                    left: "-2px",
                  }}
                />
                <Award className="w-6 h-6 text-accent relative z-10 animate-pulse" />
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-md animate-pulse" />
              </div>
            </div>
            <TrendingUp
              className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-6 h-6 text-primary opacity-0 group-hover/cta:opacity-100 transition-opacity duration-500 animate-pulse"
              style={{ animationDelay: "0.6s" }}
            />

            <div className="relative z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <Rocket className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-semibold text-primary">
                  Get Started Today
                </span>
              </div>

              {/* Heading */}
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 group-hover/cta:text-primary transition-colors duration-300">
                Ready to Discuss Your{" "}
                <span className="relative inline-block text-gradient-neon">
                  Project?
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[gradientShift_3s_ease_infinite]" />
                </span>
              </h2>

              {/* Description */}
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed group-hover/cta:text-foreground transition-colors duration-300">
                Our team of experts is ready to help you find the right
                industrial equipment solutions for your business needs.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <Link to="/contact" className="group/btn1">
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
                      Contact Our Team
                      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn1:translate-x-1" />
                    </span>
                  </Button>
                </Link>
                <Link to="/products" className="group/btn2">
                  <Button
                    variant="hero"
                    size="xl"
                    className="relative overflow-hidden w-full sm:w-auto px-8 py-6 text-base border-2 border-primary/70 group-hover/btn2:border-primary group-hover/btn2:scale-110 group-hover/btn2:bg-primary/10 transition-all duration-500 group-hover/btn2:shadow-lg group-hover/btn2:shadow-primary/30"
                  >
                    {/* Background Glow */}
                    <span className="absolute inset-0 bg-primary/20 opacity-0 group-hover/btn2:opacity-100 blur-xl animate-pulse transition-opacity duration-500" />
                    {/* Gradient Wave */}
                    <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover/btn2:opacity-100 -translate-x-full group-hover/btn2:translate-x-full transition-all duration-1000" />
                    <span className="relative z-10 flex items-center gap-2 font-semibold text-foreground group-hover/btn2:text-primary transition-colors duration-300">
                      Browse Products
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn2:translate-x-1" />
                    </span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Solutions;
