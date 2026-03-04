import Layout from "@/components/layout/Layout";
import { FileText } from "lucide-react";

const Terms = () => {
  return (
    <Layout>
      <section className="py-20 bg-industrial-charcoal border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Terms & Conditions
            </h1>
          </div>
          <p className="text-muted-foreground">Last updated: December 2024</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-invert max-w-none space-y-8">
            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using the services of Hong Kong Demai Technology Co., Ltd. ("Company", "we", "us"), 
                you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, 
                you may not access our services.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">2. Products and Services</h2>
              <p className="text-muted-foreground mb-4">
                We provide industrial machinery, equipment, and technology solutions. All products are subject to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Availability and stock confirmation</li>
                <li>Price confirmation at time of order</li>
                <li>Technical specification verification</li>
                <li>Applicable import/export regulations</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">3. Orders and Payment</h2>
              <p className="text-muted-foreground">
                All orders are subject to acceptance and availability. Payment terms will be agreed upon 
                in the commercial invoice. We reserve the right to refuse or cancel any order for any reason.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">4. Intellectual Property</h2>
              <p className="text-muted-foreground">
                All content on this website, including text, graphics, logos, and images, is the property 
                of Hong Kong Demai Technology Co., Ltd. and protected by intellectual property laws.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">5. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the fullest extent permitted by law, Hong Kong Demai Technology Co., Ltd. shall not be 
                liable for any indirect, incidental, special, consequential, or punitive damages arising 
                from your use of our services.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">6. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms shall be governed by and construed in accordance with the laws of the Hong Kong 
                Special Administrative Region, without regard to its conflict of law provisions.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">7. Contact Information</h2>
              <p className="text-muted-foreground">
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

export default Terms;
