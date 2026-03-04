import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Shield,
  FileText,
  Download,
  Building2,
  MapPin,
  CheckCircle,
  AlertCircle,
  Mail,
  Phone,
  Verified,
  Rocket,
  Star,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const documents = [
  {
    name: "Business Registration Certificate",
    type: "PDF",
    status: "placeholder",
    description: "Official Hong Kong company registration document",
  },
  {
    name: "Proof of Address",
    type: "PDF",
    status: "placeholder",
    description: "Registered business address verification",
  },
  {
    name: "Sample Commercial Invoice",
    type: "PDF",
    status: "placeholder",
    description: "Standard invoice template for transactions",
  },
  {
    name: "AML/Compliance Statement",
    type: "PDF",
    status: "placeholder",
    description: "Anti-money laundering compliance declaration",
  },
  {
    name: "Company Profile",
    type: "PDF",
    status: "placeholder",
    description: "Detailed company overview and capabilities",
  },
];

const Compliance = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    purpose: "",
    additionalNotes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    toast({
      title: "Request Submitted",
      description: `Reference ID: VER-${Date.now()
        .toString(36)
        .toUpperCase()}. Our team will contact you within 2 business days.`,
    });
  };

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
              <Verified className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">
                Official Documentation
              </span>
            </div>

            {/* Main Heading */}
            <div
              className="flex items-center gap-4 mb-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              <div className="relative group/icon">
                {/* Rotating Shield Rings - Enhanced */}
                <div
                  className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_15s_linear_infinite]"
                  style={{
                    width: "56px",
                    height: "56px",
                    top: "-8px",
                    left: "-8px",
                  }}
                />
                <div
                  className="absolute inset-0 border border-accent/20 rounded-full animate-[spin_10s_linear_infinite_reverse]"
                  style={{
                    width: "48px",
                    height: "48px",
                    top: "-4px",
                    left: "-4px",
                  }}
                />

                {/* Additional Rotating Ring */}
                <div
                  className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_20s_linear_infinite] opacity-60"
                  style={{
                    width: "64px",
                    height: "64px",
                    top: "-12px",
                    left: "-12px",
                  }}
                />

                {/* Icon Container - Enhanced */}
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center backdrop-blur-sm border-2 border-primary/30 group-hover/icon:scale-110 group-hover/icon:border-primary/60 transition-all duration-500">
                  {/* Multiple Pulsing Glow Layers */}
                  <div className="absolute inset-0 bg-primary/30 rounded-xl animate-pulse opacity-50" />
                  <div
                    className="absolute inset-0 bg-accent/20 rounded-xl animate-pulse opacity-30"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <div
                    className="absolute inset-0 bg-primary/40 rounded-xl animate-ping opacity-20"
                    style={{ animationDelay: "1s" }}
                  />

                  {/* Rotating Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-primary/40 rounded-xl opacity-0 group-hover/icon:opacity-100 animate-[spin_3s_linear_infinite] transition-opacity duration-500" />

                  {/* Icon with Animations */}
                  <Shield className="w-7 h-7 text-primary relative z-10 group-hover/icon:rotate-12 group-hover/icon:scale-110 transition-all duration-500 animate-[float_3s_ease-in-out_infinite]" />

                  {/* Sparkle Effects */}
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-ping opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500" />
                  <div
                    className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-accent rounded-full animate-ping opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500"
                    style={{ animationDelay: "0.3s" }}
                  />

                  {/* Outer Glow Ring */}
                  <div className="absolute inset-0 -m-2 border-2 border-primary/20 rounded-xl animate-pulse opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Floating Particles */}
                <div className="absolute -top-2 -right-2 w-1 h-1 bg-primary rounded-full animate-[float_4s_ease-in-out_infinite] opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500" />
                <div
                  className="absolute -bottom-2 -left-2 w-1 h-1 bg-accent rounded-full animate-[float_5s_ease-in-out_infinite] opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500"
                  style={{ animationDelay: "0.5s" }}
                />
                <div
                  className="absolute top-1/2 -left-3 w-1 h-1 bg-primary rounded-full animate-[float_3.5s_ease-in-out_infinite] opacity-0 group-hover/icon:opacity-100 transition-opacity duration-500"
                  style={{ animationDelay: "1s" }}
                />
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Compliance &{" "}
                <span className="relative inline-block text-gradient-neon">
                  Verification
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[gradientShift_3s_ease_infinite]" />
                </span>
              </h1>
            </div>

            {/* Description */}
            <p
              className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.3s" }}
            >
              This page is designed for banks, financial institutions, payment
              providers, and business partners requiring verification
              documentation for compliance purposes.
            </p>
          </div>
        </div>
      </section>

      {/* Legal Information - Redesigned */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div
            className="relative glass-card p-8 md:p-12 rounded-2xl hud-border border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/info mb-12 animate-[slideUpFade_0.8s_ease-out_forwards]"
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
                Company Legal Information
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <div className="space-y-4">
                {[
                  {
                    label: "Company Name",
                    value: "Hong Kong Demai Technology Co., Ltd.",
                    icon: Building2,
                  },
                  {
                    label: "Business Scope",
                    value:
                      "Industrial machinery, industrial equipment, technology devices, technical services",
                    icon: CheckCircle2,
                  },
                  {
                    label: "Industry Sector",
                    value: "Industrial Machinery & Technology",
                    icon: Star,
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group/item relative p-5 bg-secondary/30 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-transparent opacity-0 group-hover/item:opacity-100 rounded-xl transition-opacity duration-500" />
                    <div className="flex items-start gap-3 relative z-10">
                      <div className="relative mt-0.5 flex-shrink-0">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-sm opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                        <item.icon className="w-5 h-5 text-primary relative z-10 group-hover/item:scale-110 transition-transform duration-300" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 group-hover/item:text-foreground transition-colors">
                          {item.label}
                        </div>
                        <div className="font-display text-base text-foreground group-hover/item:text-primary transition-colors duration-300">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="group/item relative p-5 bg-secondary/30 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-transparent opacity-0 group-hover/item:opacity-100 rounded-xl transition-opacity duration-500" />
                  <div className="flex items-start gap-3 relative z-10">
                    <div className="relative mt-0.5 flex-shrink-0">
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-sm opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                      <MapPin className="w-5 h-5 text-primary relative z-10 group-hover/item:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 group-hover/item:text-foreground transition-colors">
                        Registered Address
                      </div>
                      <div className="text-foreground group-hover/item:text-primary transition-colors duration-300">
                        Room 1502, Yi Shi Commercial Building,
                        <br />
                        253–261 Hennessy Road,
                        <br />
                        Wan Chai, Hong Kong
                      </div>
                    </div>
                  </div>
                </div>
                <div className="group/item relative p-5 bg-secondary/30 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-transparent opacity-0 group-hover/item:opacity-100 rounded-xl transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3 group-hover/item:text-foreground transition-colors">
                      Contact Information
                    </div>
                    <div className="space-y-3">
                      <a
                        href="mailto:contact@demai-tech.com"
                        className="group/contact flex items-center gap-3 text-foreground hover:text-primary transition-colors duration-300"
                      >
                        <div className="relative">
                          <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover/contact:opacity-100 transition-opacity duration-300" />
                          <Mail className="w-5 h-5 text-primary relative z-10 group-hover/contact:scale-110 transition-transform duration-300" />
                        </div>
                        <span>contact@demai-tech.com</span>
                        <span className="text-xs text-muted-foreground">
                          [placeholder]
                        </span>
                      </a>
                      <a
                        href="tel:+8600000000"
                        className="group/contact flex items-center gap-3 text-foreground hover:text-primary transition-colors duration-300"
                      >
                        <div className="relative">
                          <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover/contact:opacity-100 transition-opacity duration-300" />
                          <Phone className="w-5 h-5 text-primary relative z-10 group-hover/contact:scale-110 transition-transform duration-300" />
                        </div>
                        <span>+86 0000 0000</span>
                        <span className="text-xs text-muted-foreground">
                          [placeholder]
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Available Documents - Redesigned */}
          <div
            className="mb-12 animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.2s" }}
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3 relative inline-block">
              <div className="relative">
                <div
                  className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-[spin_10s_linear_infinite] opacity-0 group-hover:opacity-100"
                  style={{
                    width: "32px",
                    height: "32px",
                    top: "-4px",
                    left: "-4px",
                  }}
                />
                <FileText className="w-7 h-7 text-primary relative z-10" />
              </div>
              <span>Available Documentation</span>
              <span className="absolute -bottom-2 left-0 w-32 h-1 bg-gradient-to-r from-primary to-transparent" />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="group/doc relative glass-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.3 + index * 0.1}s`,
                  }}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/doc:opacity-100 rounded-xl transition-opacity duration-500" />

                  {/* Header */}
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/doc:scale-110 transition-transform duration-500">
                      {/* Rotating Ring */}
                      <div className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-[spin_8s_linear_infinite] opacity-0 group-hover/doc:opacity-100 transition-opacity duration-500" />
                      <FileText className="w-6 h-6 text-primary relative z-10 group-hover/doc:rotate-12 transition-transform duration-300" />
                      {/* Glow */}
                      <div className="absolute inset-0 bg-primary/30 rounded-lg blur-xl opacity-0 group-hover/doc:opacity-100 animate-pulse transition-opacity duration-500" />
                    </div>
                    <span className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-xs font-semibold text-primary group-hover/doc:bg-primary/20 transition-colors">
                      {doc.type}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-semibold text-foreground mb-3 text-lg relative z-10 group-hover/doc:text-primary transition-colors duration-300">
                    {doc.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed relative z-10 group-hover/doc:text-foreground transition-colors duration-300">
                    {doc.description}
                  </p>

                  {/* Status */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground relative z-10 group-hover/doc:text-foreground transition-colors duration-300">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-sm opacity-0 group-hover/doc:opacity-100 transition-opacity duration-300" />
                      <AlertCircle className="w-4 h-4 text-primary relative z-10" />
                    </div>
                    <span>[Placeholder - Request via form below]</span>
                  </div>

                  {/* Bottom Border */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover/doc:opacity-100 transition-opacity duration-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Request Form - Redesigned */}
          <div
            className="relative glass-card p-8 md:p-12 rounded-2xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/form animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.4s" }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover/form:opacity-100 rounded-2xl transition-opacity duration-500" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover/form:opacity-100 rounded-2xl transition-opacity duration-500" />

            {/* Floating Elements */}
            <Sparkles className="absolute top-6 right-6 w-5 h-5 text-primary opacity-0 group-hover/form:opacity-100 transition-opacity duration-500 animate-pulse" />
            <Zap
              className="absolute top-6 left-6 w-5 h-5 text-accent opacity-0 group-hover/form:opacity-100 transition-opacity duration-500 animate-pulse"
              style={{ animationDelay: "0.3s" }}
            />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/form:scale-110 transition-transform duration-500">
                  {/* Rotating Ring */}
                  <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/form:opacity-100 transition-opacity duration-500" />
                  <Download className="w-6 h-6 text-primary relative z-10 group-hover/form:rotate-12 transition-transform duration-300" />
                  {/* Glow */}
                  <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/form:opacity-100 animate-pulse transition-opacity duration-500" />
                </div>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover/form:text-primary transition-colors duration-300">
                    Request Verification Pack
                  </h2>
                  <p className="text-muted-foreground group-hover/form:text-foreground transition-colors duration-300">
                    Submit your request for official compliance documentation.
                    Our team will respond within 2 business days.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="text-center py-12 relative z-10">
                  <div className="relative inline-block mb-6">
                    {/* Rotating Rings */}
                    <div
                      className="absolute inset-0 border-4 border-primary/30 rounded-full animate-[spin_15s_linear_infinite]"
                      style={{
                        width: "96px",
                        height: "96px",
                        top: "-8px",
                        left: "-8px",
                      }}
                    />
                    <div
                      className="absolute inset-0 border-2 border-accent/20 rounded-full animate-[spin_10s_linear_infinite_reverse]"
                      style={{
                        width: "80px",
                        height: "80px",
                        top: "-4px",
                        left: "-4px",
                      }}
                    />
                    <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border-4 border-background shadow-2xl">
                      <CheckCircle className="w-10 h-10 text-primary relative z-10" />
                      {/* Pulsing Glow */}
                      <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping opacity-75" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Request Submitted Successfully
                  </h3>
                  <p className="text-muted-foreground mb-4 text-lg">
                    Reference ID:{" "}
                    <span className="font-mono text-primary font-bold text-xl">
                      VER-{Date.now().toString(36).toUpperCase()}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Our compliance team will contact you within 2 business days
                    with the requested documentation.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 relative z-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        label: "Company Name",
                        name: "companyName",
                        placeholder: "Your company name",
                        required: true,
                      },
                      {
                        label: "Contact Name",
                        name: "contactName",
                        placeholder: "Your full name",
                        required: true,
                      },
                      {
                        label: "Email Address",
                        name: "email",
                        type: "email",
                        placeholder: "your@email.com",
                        required: true,
                      },
                      {
                        label: "Phone Number",
                        name: "phone",
                        placeholder: "+86 XXXX XXXX",
                        required: false,
                      },
                    ].map((field) => (
                      <div key={field.name} className="group/field">
                        <label className="block text-sm font-medium text-foreground mb-2 group-hover/field:text-primary transition-colors duration-300">
                          {field.label} {field.required && "*"}
                        </label>
                        <Input
                          required={field.required}
                          type={field.type || "text"}
                          value={formData[field.name as keyof typeof formData]}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              [field.name]: e.target.value,
                            })
                          }
                          className="input-industrial transition-all duration-300 focus:scale-[1.02] focus:shadow-lg focus:shadow-primary/20"
                          placeholder={field.placeholder}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="group/field">
                    <label className="block text-sm font-medium text-foreground mb-2 group-hover/field:text-primary transition-colors duration-300">
                      Purpose of Request *
                    </label>
                    <Input
                      required
                      value={formData.purpose}
                      onChange={(e) =>
                        setFormData({ ...formData, purpose: e.target.value })
                      }
                      className="input-industrial transition-all duration-300 focus:scale-[1.02] focus:shadow-lg focus:shadow-primary/20"
                      placeholder="e.g., Bank verification, Payment processor onboarding, Supplier due diligence"
                    />
                  </div>
                  <div className="group/field">
                    <label className="block text-sm font-medium text-foreground mb-2 group-hover/field:text-primary transition-colors duration-300">
                      Additional Notes
                    </label>
                    <Textarea
                      value={formData.additionalNotes}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          additionalNotes: e.target.value,
                        })
                      }
                      className="input-industrial min-h-[120px] transition-all duration-300 focus:scale-[1.01] focus:shadow-lg focus:shadow-primary/20"
                      placeholder="Any specific documents or requirements..."
                    />
                  </div>
                  <div className="pt-4">
                    <Button
                      type="submit"
                      variant="neon"
                      size="lg"
                      disabled={isSubmitting}
                      className="relative overflow-hidden w-full sm:w-auto px-8 py-6 text-base group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-primary/50 transition-all duration-500"
                    >
                      {/* Shimmer Effect */}
                      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000" />
                      {/* Pulsing Glow */}
                      <span className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 blur-2xl animate-pulse transition-opacity duration-500" />
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Request
                            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                          </>
                        )}
                      </span>
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Compliance;
