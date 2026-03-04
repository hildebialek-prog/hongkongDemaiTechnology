import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to Start Your{" "}
            <span className="text-gradient-neon">Industrial Project?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Contact our team for technical consulting, product inquiries, or to
            request a custom quote for your industrial equipment needs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/contact">
              <Button variant="neon" size="xl">
                Get a Quote
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/products">
              <Button variant="hero" size="xl">
                Browse Products
              </Button>
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-muted-foreground">
            <a
              href="mailto:contact@demai-tech.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span>
                contact@demai-tech.com{" "}
                <span className="text-xs opacity-60">[placeholder]</span>
              </span>
            </a>
            <a
              href="tel:+86 0000 0000"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" />
              <span>
                +86 0000 0000{" "}
                <span className="text-xs opacity-60">[placeholder]</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
