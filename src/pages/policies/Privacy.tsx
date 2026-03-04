import Layout from "@/components/layout/Layout";
import { Lock } from "lucide-react";

const Privacy = () => {
  return (
    <Layout>
      <section className="py-20 bg-industrial-charcoal border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-8 h-8 text-primary" />
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Privacy Policy
            </h1>
          </div>
          <p className="text-muted-foreground">Last updated: December 2024</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                Hong Kong Demai Technology Co., Ltd. collects information that you provide directly to us:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Contact information (name, email, phone number)</li>
                <li>Business information (company name, address)</li>
                <li>Order and transaction information</li>
                <li>Communication preferences</li>
                <li>Inquiry and support request details</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">We use the information we collect to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Process and fulfill your orders</li>
                <li>Communicate with you about products and services</li>
                <li>Provide customer support</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Information Sharing</h2>
              <p className="text-muted-foreground">
                We do not sell your personal information. We may share your information with:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                <li>Service providers (shipping, payment processing)</li>
                <li>Business partners for order fulfillment</li>
                <li>Legal authorities when required by law</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction. However, 
                no method of transmission over the Internet is 100% secure.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Your Rights</h2>
              <p className="text-muted-foreground mb-4">You have the right to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
                <li>Data portability</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Cookies</h2>
              <p className="text-muted-foreground">
                We use cookies and similar technologies to improve your browsing experience, analyze site 
                traffic, and understand where our visitors come from. You can control cookie settings 
                through your browser preferences.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                For privacy-related inquiries, please contact:<br /><br />
                <strong className="text-foreground">Hong Kong Demai Technology Co., Ltd.</strong><br />
                Room 1502, Yi Shi Commercial Building,<br />
                253–261 Hennessy Road, Wan Chai, Hong Kong<br />
                Email: contact@demai-tech.com [placeholder]
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
