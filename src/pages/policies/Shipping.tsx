import Layout from "@/components/layout/Layout";
import { Truck } from "lucide-react";

const Shipping = () => {
  return (
    <Layout>
      <section className="py-20 bg-industrial-charcoal border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-8 h-8 text-primary" />
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Shipping Policy
            </h1>
          </div>
          <p className="text-muted-foreground">Last updated: December 2024</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">International Shipping</h2>
              <p className="text-muted-foreground mb-4">
                Hong Kong Demai Technology Co., Ltd. ships industrial equipment worldwide. Shipping methods 
                and costs vary based on:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Product dimensions and weight</li>
                <li>Destination country</li>
                <li>Required delivery timeline</li>
                <li>Special handling requirements for machinery</li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Shipping Methods</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <h3 className="font-display font-semibold text-foreground mb-2">Air Freight</h3>
                  <p className="text-sm text-muted-foreground">Fastest option for smaller equipment and components. 3-7 business days.</p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <h3 className="font-display font-semibold text-foreground mb-2">Sea Freight</h3>
                  <p className="text-sm text-muted-foreground">Cost-effective for heavy machinery. 15-45 days depending on destination.</p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <h3 className="font-display font-semibold text-foreground mb-2">Express Courier</h3>
                  <p className="text-sm text-muted-foreground">Door-to-door delivery for small items. 2-5 business days.</p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <h3 className="font-display font-semibold text-foreground mb-2">Rail Freight</h3>
                  <p className="text-sm text-muted-foreground">Ideal for destinations along the Belt and Road. 12-18 days to Europe.</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Customs & Import Duties</h2>
              <p className="text-muted-foreground">
                Import duties, taxes, and customs clearance fees are the responsibility of the buyer unless 
                otherwise agreed in the commercial terms (Incoterms). We provide all necessary export 
                documentation including commercial invoices, packing lists, and certificates of origin.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Insurance</h2>
              <p className="text-muted-foreground">
                We recommend cargo insurance for all shipments. Insurance can be arranged through our 
                logistics partners at competitive rates. Coverage includes damage, loss, and delays 
                during transit.
              </p>
            </div>

            <div className="glass-card p-8 rounded-lg">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tracking</h2>
              <p className="text-muted-foreground">
                All shipments include tracking information. You will receive tracking details via email 
                once your order has been dispatched. For sea freight, we provide bill of lading details 
                for cargo tracking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Shipping;
