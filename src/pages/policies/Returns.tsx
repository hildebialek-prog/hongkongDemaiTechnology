import Layout from "@/components/layout/Layout";
import { RotateCcw } from "lucide-react";

const Returns = () => {
  return (
    <Layout>
      <section className="py-20 bg-industrial-charcoal border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <RotateCcw className="w-8 h-8 text-primary" />
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Returns & Refunds
            </h1>
          </div>
          <p className="text-muted-foreground">Last updated: December 2024</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Return Policy</h2>
              <p className="text-muted-foreground mb-4">
                Due to the specialized nature of industrial equipment, our return policy is subject to the following conditions:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Returns must be requested within 14 days of delivery</li>
                <li>Products must be unused, in original packaging, and in resalable condition</li>
                <li>Custom-ordered or modified equipment may not be eligible for return</li>
                <li>Return shipping costs are the responsibility of the buyer unless item is defective</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Defective Products</h2>
              <p className="text-muted-foreground mb-4">
                If you receive a defective product:
              </p>
              <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                <li>Contact us within 48 hours of receiving the shipment</li>
                <li>Document the defect with photos and videos</li>
                <li>Keep all original packaging materials</li>
                <li>We will arrange inspection and replacement or refund</li>
              </ol>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Refund Process</h2>
              <p className="text-muted-foreground mb-4">
                Approved refunds will be processed within 15 business days of receiving the returned item:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Refunds are issued to the original payment method</li>
                <li>Bank transfer refunds may take 5-10 additional business days</li>
                <li>Original shipping costs are non-refundable unless item was defective</li>
                <li>A restocking fee of up to 15% may apply for non-defective returns</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Warranty Claims</h2>
              <p className="text-muted-foreground">
                Most products include manufacturer warranties. Warranty terms vary by product and manufacturer. 
                For warranty claims, please contact us with your order number and description of the issue. 
                We will coordinate with the manufacturer to resolve warranty claims.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">How to Request a Return</h2>
              <p className="text-muted-foreground">
                To initiate a return, please contact our customer service team at contact@demai-tech.com [placeholder] 
                with your order number and reason for return. Our team will provide you with return authorization 
                and shipping instructions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Returns;
