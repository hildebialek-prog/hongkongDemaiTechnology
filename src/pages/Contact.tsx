import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  Building2,
  MessageSquare,
  Rocket,
  ArrowRight,
  Sparkles,
  Zap,
  Verified,
  Send,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    toast({
      title: "Message Sent",
      description: `Reference: INQ-${Date.now()
        .toString(36)
        .toUpperCase()}. We'll respond within 24 hours.`,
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
              <MessageSquare className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">
                Get In Touch
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              Contact{" "}
              <span className="relative inline-block text-gradient-neon">
                Us
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[gradientShift_3s_ease_infinite]" />
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.3s" }}
            >
              Get in touch with our team for product inquiries, technical
              consulting, or business partnerships. We're here to help you find
              the right industrial equipment solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info - Redesigned */}
            <div className="lg:col-span-1 space-y-6">
              {[
                {
                  icon: Building2,
                  title: "Company",
                  content: "Hong Kong Demai Technology Co., Ltd.",
                  color: "from-primary/20 to-primary/5",
                },
                {
                  icon: MapPin,
                  title: "Address",
                  content: (
                    <>
                      Room 1502, Yi Shi Commercial Building,
                      <br />
                      253–261 Hennessy Road,
                      <br />
                      Wan Chai, Hong Kong
                    </>
                  ),
                  color: "from-accent/20 to-accent/5",
                },
                {
                  icon: Mail,
                  title: "Email",
                  content: (
                    <>
                      <a
                        href="mailto:contact@demai-tech.com"
                        className="hover:text-primary transition-colors"
                      >
                        contact@demai-tech.com
                      </a>
                      <br />
                      <span className="text-xs text-muted-foreground">
                        [placeholder]
                      </span>
                    </>
                  ),
                  color: "from-primary/20 to-primary/5",
                },
                {
                  icon: Phone,
                  title: "Phone",
                  content: (
                    <>
                      <a
                        href="tel:+8600000000"
                        className="hover:text-primary transition-colors"
                      >
                        +86 0000 0000
                      </a>
                      <br />
                      <span className="text-xs text-muted-foreground">
                        [placeholder]
                      </span>
                    </>
                  ),
                  color: "from-accent/20 to-accent/5",
                },
                {
                  icon: Clock,
                  title: "Business Hours",
                  content: (
                    <>
                      Monday - Friday: 9:00 - 18:00 HKT
                      <br />
                      Saturday: 10:00 - 14:00 HKT
                    </>
                  ),
                  color: "from-primary/20 to-primary/5",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group/card relative glass-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.1 + index * 0.1}s`,
                  }}
                >
                  {/* Animated Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500`}
                  />

                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4 relative z-10">
                    <div
                      className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center group-hover/card:scale-110 transition-transform duration-500`}
                    >
                      {/* Rotating Ring */}
                      <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                      <item.icon className="w-6 h-6 text-primary relative z-10 group-hover/card:rotate-12 transition-transform duration-300" />
                      {/* Glow */}
                      <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/card:opacity-100 animate-pulse transition-opacity duration-500" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground text-lg group-hover/card:text-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="text-muted-foreground relative z-10 group-hover/card:text-foreground transition-colors duration-300">
                    {item.content}
                  </div>

                  {/* Bottom Border */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                </div>
              ))}
            </div>

            {/* Contact Form - Redesigned */}
            <div className="lg:col-span-2">
              <div
                className="relative glass-card p-8 md:p-12 rounded-2xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group/form animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: "0.2s" }}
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
                  <div className="flex items-center gap-4 mb-8">
                    <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/form:scale-110 transition-transform duration-500">
                      {/* Rotating Ring */}
                      <div className="absolute inset-0 border-2 border-primary/30 rounded-xl animate-[spin_10s_linear_infinite] opacity-0 group-hover/form:opacity-100 transition-opacity duration-500" />
                      <Send className="w-6 h-6 text-primary relative z-10 group-hover/form:rotate-12 transition-transform duration-300" />
                      {/* Glow */}
                      <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/form:opacity-100 animate-pulse transition-opacity duration-500" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover/form:text-primary transition-colors duration-300">
                        Send us a Message
                      </h2>
                      <p className="text-muted-foreground group-hover/form:text-foreground transition-colors duration-300">
                        Fill out the form below and we'll get back to you soon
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
                        Message Sent Successfully
                      </h3>
                      <p className="text-muted-foreground mb-4 text-lg">
                        Reference:{" "}
                        <span className="font-mono text-primary font-bold text-xl">
                          INQ-{Date.now().toString(36).toUpperCase()}
                        </span>
                      </p>
                      <p className="text-sm text-muted-foreground max-w-md mx-auto">
                        Our team will respond within 24 business hours.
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
                            label: "Your Name",
                            name: "name",
                            placeholder: "John Doe",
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
                          {
                            label: "Company",
                            name: "company",
                            placeholder: "Your company name",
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
                              value={
                                formData[field.name as keyof typeof formData]
                              }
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
                          Subject *
                        </label>
                        <Select
                          value={formData.subject}
                          onValueChange={(value) =>
                            setFormData({ ...formData, subject: value })
                          }
                        >
                          <SelectTrigger className="input-industrial transition-all duration-300 focus:scale-[1.02] focus:shadow-lg focus:shadow-primary/20">
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="product-inquiry">
                              Product Inquiry
                            </SelectItem>
                            <SelectItem value="quote-request">
                              Quote Request
                            </SelectItem>
                            <SelectItem value="technical-support">
                              Technical Support
                            </SelectItem>
                            <SelectItem value="partnership">
                              Business Partnership
                            </SelectItem>
                            <SelectItem value="compliance">
                              Compliance/Verification
                            </SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="group/field">
                        <label className="block text-sm font-medium text-foreground mb-2 group-hover/field:text-primary transition-colors duration-300">
                          Message *
                        </label>
                        <Textarea
                          required
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="input-industrial min-h-[160px] transition-all duration-300 focus:scale-[1.01] focus:shadow-lg focus:shadow-primary/20"
                          placeholder="How can we help you?"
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
                                Sending...
                              </>
                            ) : (
                              <>
                                Send Message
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

              {/* Map - Redesigned */}
              <div
                className="mt-8 relative glass-card p-4 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 group/map overflow-hidden animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: "0.3s" }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/map:opacity-100 rounded-xl transition-opacity duration-500" />

                {/* Header */}
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover/map:scale-110 transition-transform duration-500">
                    {/* Rotating Ring */}
                    <div className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-[spin_10s_linear_infinite] opacity-0 group-hover/map:opacity-100 transition-opacity duration-500" />
                    <MapPin className="w-5 h-5 text-primary relative z-10 group-hover/map:rotate-12 transition-transform duration-300" />
                    {/* Glow */}
                    <div className="absolute inset-0 bg-primary/30 rounded-lg blur-xl opacity-0 group-hover/map:opacity-100 animate-pulse transition-opacity duration-500" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground group-hover/map:text-primary transition-colors duration-300">
                    Office Location
                  </h3>
                </div>

                {/* Map Container */}
                <div className="relative rounded-lg overflow-hidden border border-border/30 group-hover/map:border-primary/30 transition-colors duration-300">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.8089669368!2d114.1691!3d22.2783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3404007b0b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2sHennessy%20Road%2C%20Wan%20Chai%2C%20Hong%20Kong!5e0!3m2!1sen!2shk!4v1699999999999!5m2!1sen!2shk"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
