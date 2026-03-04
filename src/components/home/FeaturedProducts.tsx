import { Link } from "react-router-dom";
import { Star, ArrowRight, Sparkles } from "lucide-react";
import { products, type Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";

const FeaturedProducts = () => {
  // Get featured products (high rating, new products, or popular ones)
  const featuredProducts: Product[] = products
    .filter((p) => p.rating >= 4.5 || p.isNew)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[gridMove_20s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Featured Products
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Premium <span className="text-gradient-neon">Solutions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Discover our most trusted and highly-rated industrial equipment
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProducts.map((product, index) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group/product relative glass-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{
                opacity: 0,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />

              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-secondary/30">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/product:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <Badge className="bg-primary text-primary-foreground border-primary">
                      New
                    </Badge>
                  )}
                  <Badge
                    variant="secondary"
                    className="bg-background/80 backdrop-blur-sm border-primary/30"
                  >
                    <Star className="w-3 h-3 text-primary fill-primary mr-1" />
                    {product.rating}
                  </Badge>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 relative z-10">
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover/product:text-primary transition-colors duration-300 line-clamp-2">
                  {product.name}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 group-hover/product:text-foreground transition-colors duration-300">
                  {product.shortDescription}
                </p>

                {/* Specs Preview */}
                {product.specs && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {Object.entries(product.specs)
                      .slice(0, 2)
                      .map(([key, value]) => (
                        <Badge
                          key={key}
                          variant="secondary"
                          className="text-xs"
                        >
                          {value}
                        </Badge>
                      ))}
                  </div>
                )}

                {/* View Details Link */}
                <div className="flex items-center text-primary text-sm font-medium group-hover/product:translate-x-2 transition-transform duration-300">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/products">
            <button className="group/btn relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:scale-110 hover:shadow-2xl hover:shadow-primary/50 transition-all duration-500">
              <span>View All Products</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover/btn:opacity-100 animate-pulse transition-opacity duration-500" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
