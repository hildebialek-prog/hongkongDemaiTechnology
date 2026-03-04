import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Grid,
  List,
  ArrowRight,
  Star,
  Sparkles,
} from "lucide-react";
import { products, getProductsByCategory, type Product } from "@/data/products";

const categories = [
  { slug: "all", name: "All Products" },
  { slug: "machinery", name: "Industrial Machinery" },
  { slug: "equipment", name: "Industrial Equipment" },
  { slug: "tools", name: "Tools & Measuring" },
  { slug: "components", name: "Motors & Components" },
  { slug: "electrical", name: "Electrical Equipment" },
  { slug: "specialty", name: "Specialty Tech" },
];

const Products = () => {
  const { category } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const activeCategory = category || "all";
  const filteredProducts = getProductsByCategory(activeCategory)
    .filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price-low") return (a.price || 0) - (b.price || 0);
      if (sortBy === "price-high") return (b.price || 0) - (a.price || 0);
      if (sortBy === "rating") return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });

  return (
    <Layout>
      {/* Hero Banner - Redesigned */}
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
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">
                {filteredProducts.length} Products Available
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              {categories.find((c) => c.slug === activeCategory)?.name ||
                "Products"}{" "}
              {activeCategory !== "all" && (
                <span className="relative inline-block text-gradient-neon">
                  Collection
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[gradientShift_3s_ease_infinite]" />
                </span>
              )}
            </h1>

            {/* Description */}
            <p
              className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.3s" }}
            >
              Browse our comprehensive selection of industrial machinery,
              equipment, and technology solutions. Quality products for your
              business needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Redesigned */}
            <aside className="w-full lg:w-64 flex-shrink-0">
              <div
                className="relative glass-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 sticky top-24 group/sidebar animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: "0.1s" }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/sidebar:opacity-100 rounded-xl transition-opacity duration-500" />

                <div className="relative z-10">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2 group-hover/sidebar:text-primary transition-colors duration-300">
                    <div className="relative">
                      <div
                        className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-[spin_10s_linear_infinite] opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-500"
                        style={{
                          width: "24px",
                          height: "24px",
                          top: "-2px",
                          left: "-2px",
                        }}
                      />
                      <Filter className="w-5 h-5 text-primary relative z-10" />
                    </div>
                    Categories
                  </h3>
                  <nav className="space-y-2">
                    {categories.map((cat, index) => (
                      <Link
                        key={cat.slug}
                        to={
                          cat.slug === "all"
                            ? "/products"
                            : `/products/${cat.slug}`
                        }
                        className={`group/link relative block px-4 py-3 rounded-lg text-sm transition-all duration-300 ${
                          activeCategory === cat.slug
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                            : "text-muted-foreground hover:bg-secondary hover:text-foreground hover:translate-x-1"
                        }`}
                        style={{ animationDelay: `${0.2 + index * 0.05}s` }}
                      >
                        {/* Active Indicator */}
                        {activeCategory === cat.slug && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-l-lg" />
                        )}
                        {/* Hover Arrow */}
                        <ArrowRight
                          className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-all duration-300 ${
                            activeCategory === cat.slug
                              ? "opacity-0"
                              : "opacity-0 group-hover/link:opacity-100 -translate-x-2 group-hover/link:translate-x-0"
                          }`}
                        />
                        <span className="relative z-10">{cat.name}</span>
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar - Redesigned */}
              <div
                className="flex flex-col sm:flex-row gap-4 mb-8 animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: "0.2s" }}
              >
                <div className="relative flex-1 group/search">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover/search:text-primary transition-colors duration-300 z-10" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 input-industrial transition-all duration-300 focus:scale-[1.02] focus:shadow-lg focus:shadow-primary/20"
                  />
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-48 input-industrial transition-all duration-300 focus:scale-[1.02] focus:shadow-lg focus:shadow-primary/20">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="price-low">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-high">
                      Price: High to Low
                    </SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="transition-all duration-300 hover:scale-110"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="transition-all duration-300 hover:scale-110"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Products Grid */}
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`group/product relative glass-card card-tilt neon-edge rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 ${
                      viewMode === "list" ? "flex" : ""
                    }`}
                  >
                    {/* Animated Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/product:opacity-100 rounded-xl transition-opacity duration-500" />

                    {/* Image Container */}
                    <div
                      className={`relative bg-secondary/30 flex items-center justify-center overflow-hidden ${
                        viewMode === "list" ? "w-48 h-48 flex-shrink-0" : "h-64"
                      }`}
                    >
                      {/* Image with Hover Effect */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-100 group-hover/product:opacity-0"
                      />
                      <img
                        src={product.imageHover}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-0 group-hover/product:opacity-100"
                      />

                      {/* New Badge */}
                      {product.isNew && (
                        <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1 z-10">
                          <Sparkles className="w-3 h-3" />
                          New
                        </div>
                      )}

                      {/* Rating Badge */}
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold flex items-center gap-1 z-10">
                        <Star className="w-3 h-3 text-primary fill-primary" />
                        {product.rating}
                      </div>

                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 relative z-10">
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover/product:text-primary transition-colors duration-300">
                        {product.name}
                      </h3>

                      {/* Short Description */}
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 group-hover/product:text-foreground transition-colors duration-300">
                        {product.shortDescription}
                      </p>

                      {/* Specs */}
                      {product.specs && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {Object.entries(product.specs)
                            .slice(0, 3)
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

                      {/* Price and Button */}
                      <div className="flex items-center justify-between">
                        {/* {product.price && (
                          <span className="font-display text-xl font-bold text-primary">
                            ${product.price.toLocaleString()}
                          </span>
                        )} */}
                        <Button
                          variant="industrial"
                          size="sm"
                          className="group-hover/product:border-primary group-hover/product:text-primary transition-all duration-300"
                          asChild
                        >
                          <Link to={`/product/${product.id}`}>
                            View Details
                            <ArrowRight className="w-4 h-4 ml-1 group-hover/product:translate-x-1 transition-transform duration-300" />
                          </Link>
                        </Button>
                      </div>
                    </div>

                    {/* Bottom Border Animation */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">
                    No products found matching your criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
