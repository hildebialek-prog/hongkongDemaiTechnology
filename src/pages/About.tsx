import Layout from "@/components/layout/Layout";
import {
  Shield,
  Award,
  Globe,
  Users,
  Building2,
  MapPin,
  Calendar,
  Target,
  Rocket,
  TrendingUp,
  Star,
  Verified,
  Zap,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

const milestones = [
  {
    year: "2025",
    title: "Company Founded",
    description:
      "Hong Kong Demai Technology Co., Ltd. established in Wan Chai, Hong Kong. Beginning our journey as a trusted partner for industrial machinery and technology solutions.",
    icon: Building2,
    isFuture: false,
  },
  {
    year: "2026",
    title: "Strategic Expansion & Innovation",
    description:
      "Planned expansion of global supplier network, launch of advanced procurement platform, and introduction of comprehensive technical consulting services. Our vision is to become a leading force in industrial equipment solutions.",
    icon: Rocket,
    isFuture: true,
  },
];

const About = () => {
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
                Our Story
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              About{" "}
              <span className="relative inline-block text-gradient-neon">
                DEMAI
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[gradientShift_3s_ease_infinite]" />
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.3s" }}
            >
              Your trusted partner for industrial machinery, equipment, and
              technology solutions. Based in Hong Kong, serving businesses
              worldwide with quality, compliance, and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview - Redesigned */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Mission Section */}
            <div
              className="animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.1s" }}
            >
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 relative inline-block">
                Our Mission
                <span className="absolute -bottom-2 left-0 w-20 h-1 bg-gradient-to-r from-primary to-transparent" />
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                Hong Kong Demai Technology Co., Ltd. is dedicated to providing
                premium industrial machinery, equipment, and technology
                solutions to businesses worldwide. We bridge the gap between
                global manufacturers and businesses seeking reliable,
                high-quality industrial equipment.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                With our commitment to quality, compliance, and customer
                service, we've established ourselves as a trusted name in
                industrial procurement. Our team of experts ensures that every
                product meets stringent quality standards before reaching our
                customers.
              </p>

              {/* Vision Card */}
              <div className="group/vision relative glass-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/vision:opacity-100 rounded-xl transition-opacity duration-500" />
                <div className="flex items-center gap-4 relative z-10">
                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/vision:scale-110 transition-transform duration-500">
                    {/* Rotating Ring */}
                    <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_8s_linear_infinite] opacity-0 group-hover/vision:opacity-100 transition-opacity duration-500" />
                    <Target className="w-7 h-7 text-primary relative z-10 group-hover/vision:rotate-12 transition-transform duration-300" />
                    {/* Glow */}
                    <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/vision:opacity-100 animate-pulse transition-opacity duration-500" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-foreground text-lg mb-1 group-hover/vision:text-primary transition-colors duration-300">
                      Our Vision
                    </div>
                    <div className="text-sm text-muted-foreground group-hover/vision:text-foreground transition-colors duration-300">
                      To be the world's most trusted industrial equipment
                      partner
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Globe,
                  label: "Global Network",
                  value: "50+ Countries",
                  color: "from-primary/20 to-primary/5",
                },
                {
                  icon: Award,
                  label: "Quality Products",
                  value: "1000+",
                  color: "from-accent/20 to-accent/5",
                },
                {
                  icon: Users,
                  label: "Satisfied Clients",
                  value: "500+",
                  color: "from-primary/20 to-primary/5",
                },
                {
                  icon: Shield,
                  label: "Years of Trust",
                  value: "5+",
                  color: "from-accent/20 to-accent/5",
                },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="group/stat relative glass-card p-6 rounded-xl text-center border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.2 + index * 0.1}s`,
                  }}
                >
                  {/* Animated Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover/stat:opacity-100 rounded-xl transition-opacity duration-500`}
                  />

                  {/* Icon Container */}
                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover/stat:scale-110 transition-transform duration-500">
                    {/* Rotating Ring */}
                    <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500" />
                    <stat.icon className="w-7 h-7 text-primary relative z-10 group-hover/stat:rotate-12 transition-transform duration-300" />
                    {/* Glow */}
                    <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/stat:opacity-100 animate-pulse transition-opacity duration-500" />
                  </div>

                  <div className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover/stat:text-primary transition-colors duration-300 relative z-10">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground group-hover/stat:text-foreground transition-colors duration-300 relative z-10">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Legal Information Block - Redesigned */}
      <section className="py-20 md:py-28 bg-industrial-charcoal border-y border-border relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[gridMove_20s_linear_infinite]" />
        </div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <div
            className="relative glass-card p-8 md:p-12 rounded-2xl hud-border border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/info animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover/info:opacity-100 rounded-2xl transition-opacity duration-500" />

            {/* Header */}
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/info:scale-110 transition-transform duration-500">
                {/* Rotating Ring */}
                <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/info:opacity-100 transition-opacity duration-500" />
                <Building2 className="w-7 h-7 text-primary relative z-10 group-hover/info:rotate-12 transition-transform duration-300" />
                {/* Glow */}
                <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/info:opacity-100 animate-pulse transition-opacity duration-500" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground group-hover/info:text-primary transition-colors duration-300">
                Company Information
              </h2>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Legal Entity */}
              <div className="group/legal relative p-6 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-transparent opacity-0 group-hover/legal:opacity-100 rounded-xl transition-opacity duration-500" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-4 group-hover/legal:text-primary transition-colors duration-300 relative z-10">
                  Legal Entity
                </h3>
                <div className="space-y-4 text-muted-foreground relative z-10">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p>
                      <span className="text-foreground font-medium">
                        Company Name:
                      </span>{" "}
                      Hong Kong Demai Technology Co., Ltd.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p>
                      <span className="text-foreground font-medium">
                        Business Scope:
                      </span>{" "}
                      Industrial machinery, industrial equipment, technology
                      devices, technical services
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p>
                      <span className="text-foreground font-medium">
                        Sector:
                      </span>{" "}
                      Industrial Machinery & Technology
                    </p>
                  </div>
                </div>
              </div>

              {/* Registered Address */}
              <div className="group/address relative p-6 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-transparent opacity-0 group-hover/address:opacity-100 rounded-xl transition-opacity duration-500" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-4 group-hover/address:text-primary transition-colors duration-300 relative z-10">
                  Registered Address
                </h3>
                <div className="flex items-start gap-3 relative z-10">
                  <div className="relative mt-1 flex-shrink-0">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover/address:opacity-100 transition-opacity duration-300" />
                    <MapPin className="w-6 h-6 text-primary relative z-10 group-hover/address:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed group-hover/address:text-foreground transition-colors duration-300">
                    Room 1502, Yi Shi Commercial Building,
                    <br />
                    253–261 Hennessy Road,
                    <br />
                    Wan Chai, Hong Kong
                  </p>
                </div>
              </div>
            </div>

            {/* Compliance Badge */}
            <div className="mt-8 pt-8 border-t border-border/50 relative z-10">
              <div className="group/compliance relative inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-primary/10 border border-primary/30 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover/compliance:opacity-100 rounded-xl transition-opacity duration-500" />
                <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/compliance:scale-110 transition-transform duration-500">
                  {/* Rotating Ring */}
                  <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_8s_linear_infinite] opacity-0 group-hover/compliance:opacity-100 transition-opacity duration-500" />
                  <Verified className="w-5 h-5 text-primary relative z-10 group-hover/compliance:rotate-12 transition-transform duration-300" />
                  {/* Glow */}
                  <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl opacity-0 group-hover/compliance:opacity-100 animate-pulse transition-opacity duration-500" />
                </div>
                <div className="relative z-10">
                  <span className="font-display font-semibold text-primary text-lg block mb-1">
                    Compliance Ready
                  </span>
                  <span className="text-sm text-muted-foreground group-hover/compliance:text-foreground transition-colors duration-300">
                    Full documentation available for bank verification and KYC
                    requirements
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline - Redesigned */}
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
              Our <span className="text-gradient-neon">Journey</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Key milestones in our growth as a trusted industrial equipment
              provider
            </p>
          </div>

          {/* Timeline - Professional Redesign */}
          <div className="max-w-5xl mx-auto relative">
            {/* Vertical Timeline Line (Desktop) */}
            <div className="hidden md:block absolute left-10 top-0 bottom-0 w-1">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/60 to-primary/30 rounded-full" />
              {/* Animated Pulse Points */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rounded-full animate-pulse" />
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              />
            </div>

            {milestones.map((milestone, index) => {
              const IconComponent = milestone.icon;
              return (
                <div
                  key={index}
                  className="relative flex flex-col md:flex-row gap-6 md:gap-8 mb-16 last:mb-0 group/timeline animate-[slideUpFade_0.8s_ease-out_forwards]"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.2 + index * 0.15}s`,
                  }}
                >
                  {/* Timeline Node - Enhanced */}
                  <div className="flex flex-col items-center md:items-start flex-shrink-0 relative z-10 md:w-20">
                    {/* Year Badge - Always Visible */}
                    <div
                      className={`px-4 py-2 rounded-full border-2 font-display font-bold text-sm mb-4 transition-all duration-500 ${
                        milestone.isFuture
                          ? "bg-accent/10 border-accent/50 text-accent shadow-lg shadow-accent/20"
                          : "bg-primary/10 border-primary/50 text-primary shadow-lg shadow-primary/20"
                      }`}
                    >
                      {milestone.year}
                    </div>

                    {/* Icon Container - Enhanced */}
                    <div
                      className={`relative w-20 h-20 rounded-full flex items-center justify-center border-4 shadow-2xl transition-all duration-500 group-hover/timeline:scale-110 ${
                        milestone.isFuture
                          ? "bg-gradient-to-br from-accent/30 to-accent/10 border-accent/40"
                          : "bg-gradient-to-br from-primary/30 to-primary/10 border-primary/40"
                      }`}
                    >
                      {/* Rotating Rings - Enhanced */}
                      <div
                        className={`absolute inset-0 border-2 rounded-full animate-[spin_8s_linear_infinite] opacity-0 group-hover/timeline:opacity-100 transition-opacity duration-500 ${
                          milestone.isFuture
                            ? "border-accent/40"
                            : "border-primary/40"
                        }`}
                      />
                      <div
                        className={`absolute inset-2 border rounded-full animate-[spin_6s_linear_infinite_reverse] opacity-0 group-hover/timeline:opacity-100 transition-opacity duration-500 ${
                          milestone.isFuture
                            ? "border-accent/30"
                            : "border-primary/30"
                        }`}
                      />

                      {/* Icon */}
                      <IconComponent
                        className={`w-9 h-9 relative z-10 group-hover/timeline:rotate-12 transition-transform duration-300 ${
                          milestone.isFuture ? "text-accent" : "text-primary"
                        }`}
                      />

                      {/* Glow Effect */}
                      <div
                        className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover/timeline:opacity-100 animate-pulse transition-opacity duration-500 ${
                          milestone.isFuture ? "bg-accent/40" : "bg-primary/40"
                        }`}
                      />

                      {/* Pulsing Ring for Future */}
                      {milestone.isFuture && (
                        <div className="absolute inset-0 border-2 border-accent/50 rounded-full animate-ping opacity-75" />
                      )}
                    </div>

                    {/* Connecting Arrow (Mobile) */}
                    {index < milestones.length - 1 && (
                      <div className="md:hidden flex items-center justify-center my-4">
                        <ArrowRight className="w-6 h-6 text-primary/50 rotate-90" />
                      </div>
                    )}
                  </div>

                  {/* Content Card - Enhanced */}
                  <div className="flex-1 pb-8 group/card">
                    <div
                      className={`relative glass-card p-8 rounded-2xl border-2 transition-all duration-500 hover:scale-105 hover:shadow-2xl h-full ${
                        milestone.isFuture
                          ? "border-accent/30 hover:border-accent/60 hover:shadow-accent/30"
                          : "border-primary/30 hover:border-primary/60 hover:shadow-primary/30"
                      }`}
                    >
                      {/* Animated Background */}
                      <div
                        className={`absolute inset-0 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 ${
                          milestone.isFuture
                            ? "bg-gradient-to-br from-accent/0 via-accent/8 to-accent/5"
                            : "bg-gradient-to-br from-primary/0 via-primary/8 to-primary/5"
                        }`}
                      />

                      {/* Pattern Overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover/card:opacity-100 rounded-2xl transition-opacity duration-500" />

                      {/* Year Badge in Card */}
                      <div className="flex items-center gap-3 mb-4 relative z-10">
                        <div
                          className={`px-3 py-1 rounded-lg font-display font-bold text-sm ${
                            milestone.isFuture
                              ? "bg-accent/20 text-accent"
                              : "bg-primary/20 text-primary"
                          }`}
                        >
                          {milestone.year}
                        </div>
                        {milestone.isFuture && (
                          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-accent/10 border border-accent/30">
                            <Lightbulb className="w-3 h-3 text-accent" />
                            <span className="text-xs font-semibold text-accent">
                              Future Vision
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Title */}
                      <h3
                        className={`font-display text-2xl md:text-3xl font-bold mb-4 relative z-10 group-hover/card:transition-colors duration-300 ${
                          milestone.isFuture
                            ? "text-foreground group-hover/card:text-accent"
                            : "text-foreground group-hover/card:text-primary"
                        }`}
                      >
                        {milestone.title}
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed text-base relative z-10 group-hover/card:text-foreground transition-colors duration-300">
                        {milestone.description}
                      </p>

                      {/* Bottom Border Animation */}
                      <div
                        className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 ${
                          milestone.isFuture
                            ? "bg-gradient-to-r from-transparent via-accent to-transparent"
                            : "bg-gradient-to-r from-transparent via-primary to-transparent"
                        }`}
                      />

                      {/* Corner Accent */}
                      <div
                        className={`absolute top-0 right-0 w-20 h-20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 ${
                          milestone.isFuture
                            ? "bg-gradient-to-br from-accent/10 to-transparent rounded-tr-2xl"
                            : "bg-gradient-to-br from-primary/10 to-transparent rounded-tr-2xl"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Connecting Line (Desktop) */}
                  {index < milestones.length - 1 && (
                    <div className="hidden md:block absolute left-10 top-24 bottom-0 w-1">
                      <div
                        className={`h-full bg-gradient-to-b ${
                          milestone.isFuture
                            ? "from-primary/30 via-accent/50 to-accent/30"
                            : "from-primary/30 via-primary/50 to-primary/30"
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
