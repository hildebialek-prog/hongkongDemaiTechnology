import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  Star,
  Sparkles,
  CheckCircle2,
  ShoppingCart,
  MessageCircle,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Factory,
  Wrench,
  Ruler,
  Package,
  Power,
  Lightbulb,
  Share2,
  Heart,
  Truck,
  Shield,
  Award,
  X,
  Maximize2,
} from "lucide-react";
import {
  getProductById,
  getProductsByCategory,
  type Product,
} from "@/data/products";

const categoryIcons: Record<string, typeof Factory> = {
  machinery: Factory,
  equipment: Wrench,
  tools: Ruler,
  components: Package,
  electrical: Power,
  specialty: Lightbulb,
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  // Reset and load product when id changes
  useEffect(() => {
    // Fix URL if it's missing leading slash (GTranslate might modify it)
    if (typeof window !== "undefined") {
      const currentPath = window.location.pathname;
      if (
        currentPath &&
        !currentPath.startsWith("/") &&
        currentPath.startsWith("product/")
      ) {
        const fixedPath = `/${currentPath}`;
        window.history.replaceState({}, "", fixedPath);
      }
    }

    if (id) {
      // Decode ID in case it was encoded
      const decodedId = decodeURIComponent(id);
      const foundProduct = getProductById(decodedId);

      if (foundProduct) {
        setProduct(foundProduct);
        // Reset states when product changes
        setSelectedImageIndex(0);
        setLightboxImageIndex(0);
        setIsLightboxOpen(false);

        // Scroll to top when navigating to new product
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        // Product not found - try to redirect after a delay
        console.warn(`Product with ID "${decodedId}" not found`);
        setProduct(null);
      }
    } else {
      setProduct(null);
    }
  }, [id]);

  // Get related products - must be computed before early return
  const relatedProducts = product
    ? getProductsByCategory(product.category)
        .filter((p) => p.id !== product.id)
        .slice(0, 4)
    : [];

  // Get images - must be computed before early return
  const allImages = product
    ? [product.image, product.imageHover, ...product.image_gallery]
    : [];
  const CategoryIcon = product
    ? categoryIcons[product.category] || Factory
    : Factory;

  // Load favorite state from localStorage
  useEffect(() => {
    if (product) {
      const favorites = JSON.parse(
        localStorage.getItem("favoriteProducts") || "[]"
      );
      setIsFavorite(favorites.includes(product.id));
    }
  }, [product]);

  // Navigate back if product not found
  useEffect(() => {
    if (id && !product) {
      // Small delay to allow product to load first
      const timeoutId = setTimeout(() => {
        if (!product) {
          navigate("/products", { replace: true });
        }
      }, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [id, product, navigate]);

  // Keyboard navigation for lightbox - must be before early return
  useEffect(() => {
    if (!isLightboxOpen || !product || allImages.length === 0) return;

    const imagesLength = allImages.length;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setLightboxImageIndex(
          (prev) => (prev - 1 + imagesLength) % imagesLength
        );
      } else if (e.key === "ArrowRight") {
        setLightboxImageIndex((prev) => (prev + 1) % imagesLength);
      } else if (e.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, product, allImages.length]);

  // Show loading state while product is being loaded
  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const handleImageChange = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handlePrevImage = () => {
    setSelectedImageIndex(
      (prev) => (prev - 1 + allImages.length) % allImages.length
    );
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const handleLightboxPrev = () => {
    setLightboxImageIndex(
      (prev) => (prev - 1 + allImages.length) % allImages.length
    );
  };

  const handleLightboxNext = () => {
    setLightboxImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const openLightbox = (index: number) => {
    setLightboxImageIndex(index);
    setIsLightboxOpen(true);
  };

  // Handle Request Quote
  const handleRequestQuote = () => {
    if (!product) return;

    // Navigate to contact page with product info
    navigate("/contact", {
      state: {
        productName: product.name,
        productId: product.id,
        subject: `Quote Request for ${product.name}`,
      },
    });

    toast({
      title: "Redirecting to Contact",
      description: `We'll help you get a quote for ${product.name}`,
    });
  };

  // Handle Favorite Toggle
  const handleToggleFavorite = () => {
    if (!product) return;

    const favorites = JSON.parse(
      localStorage.getItem("favoriteProducts") || "[]"
    );
    const newFavoriteState = !isFavorite;

    if (newFavoriteState) {
      // Add to favorites
      if (!favorites.includes(product.id)) {
        favorites.push(product.id);
        localStorage.setItem("favoriteProducts", JSON.stringify(favorites));
        toast({
          title: "Added to Favorites",
          description: `${product.name} has been added to your favorites.`,
        });
      }
    } else {
      // Remove from favorites
      const updatedFavorites = favorites.filter(
        (favId: string) => favId !== product.id
      );
      localStorage.setItem(
        "favoriteProducts",
        JSON.stringify(updatedFavorites)
      );
      toast({
        title: "Removed from Favorites",
        description: `${product.name} has been removed from your favorites.`,
      });
    }

    setIsFavorite(newFavoriteState);
  };

  // Handle Share
  const handleShare = async () => {
    if (!product) return;

    const shareData = {
      title: product.name,
      text: product.shortDescription,
      url: window.location.href,
    };

    try {
      // Check if Web Share API is supported
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast({
          title: "Shared Successfully",
          description: "Product link has been shared.",
        });
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied!",
          description: "Product link has been copied to your clipboard.",
        });
      }
    } catch (error) {
      // User cancelled or error occurred
      if ((error as Error).name !== "AbortError") {
        // Fallback: Copy to clipboard
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast({
            title: "Link Copied!",
            description: "Product link has been copied to your clipboard.",
          });
        } catch (clipboardError) {
          toast({
            title: "Share Failed",
            description: "Unable to share. Please try again.",
            variant: "destructive",
          });
        }
      }
    }
  };

  return (
    <Layout>
      {/* Hero Section with Breadcrumb */}
      <section className="relative py-8 md:py-12 bg-industrial-charcoal border-b border-border overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_25s_linear_infinite]" />
        </div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <nav
            className="mb-6 animate-[slideUpFade_0.6s_ease-out_forwards]"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link
                to="/"
                className="hover:text-primary transition-colors duration-300"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                to="/products"
                className="hover:text-primary transition-colors duration-300"
              >
                Products
              </Link>
              <span>/</span>
              <Link
                to={`/products/${product.category}`}
                className="hover:text-primary transition-colors duration-300"
              >
                {product.category.charAt(0).toUpperCase() +
                  product.category.slice(1)}
              </Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </div>
          </nav>

          {/* Back Button */}
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="mb-6 group animate-[slideUpFade_0.6s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to Products
          </Button>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-12 md:py-20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <div
              className="space-y-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.2s" }}
            >
              {/* Main Image */}
              <div className="relative group/main-image">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all duration-500">
                  <img
                    src={allImages[selectedImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 cursor-zoom-in group-hover/main-image:scale-105"
                    onClick={() => openLightbox(selectedImageIndex)}
                  />

                  {/* Zoom Indicator */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-sm text-xs font-medium flex items-center gap-2 opacity-0 group-hover/main-image:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Click to enlarge
                  </div>

                  {/* Image Navigation - Always Visible */}
                  {allImages.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrevImage();
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/95 backdrop-blur-md border-2 border-border/50 hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 z-20 group/nav"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-6 h-6 group-hover/nav:-translate-x-0.5 transition-transform duration-300" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNextImage();
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/95 backdrop-blur-md border-2 border-border/50 hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 z-20 group/nav"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-6 h-6 group-hover/nav:translate-x-0.5 transition-transform duration-300" />
                      </button>

                      {/* Image Counter */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-background/90 backdrop-blur-sm text-xs font-medium flex items-center gap-2 opacity-0 group-hover/main-image:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                        <span>{selectedImageIndex + 1}</span>
                        <span className="text-muted-foreground">/</span>
                        <span>{allImages.length}</span>
                      </div>
                    </>
                  )}

                  {/* New Badge */}
                  {product.isNew && (
                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1.5 z-10 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      New
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent opacity-0 group-hover/main-image:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {allImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageChange(index)}
                      className={`relative flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        selectedImageIndex === index
                          ? "border-primary scale-105 shadow-lg shadow-primary/20"
                          : "border-border/50 hover:border-primary/50"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {selectedImageIndex === index && (
                        <div className="absolute inset-0 bg-primary/20" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div
              className="space-y-8 animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0, animationDelay: "0.3s" }}
            >
              {/* Category Badge */}
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 flex items-center gap-2">
                  <CategoryIcon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary capitalize">
                    {product.category.replace("-", " ")}
                  </span>
                </div>
                {product.rating && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm font-semibold">
                      {product.rating}
                    </span>
                  </div>
                )}
              </div>

              {/* Product Name */}
              <div>
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              {/* Full Description */}
              <div className="prose prose-invert max-w-none">
                <p className="text-base text-muted-foreground leading-relaxed">
                  {product.fullDescription}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="flex-1 group relative overflow-hidden"
                  onClick={handleRequestQuote}
                >
                  <ShoppingCart className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Request Quote
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[shimmer_2s_linear_infinite] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="group"
                  onClick={handleToggleFavorite}
                >
                  <Heart
                    className={`w-5 h-5 mr-2 transition-all duration-300 ${
                      isFavorite
                        ? "fill-primary text-primary scale-110"
                        : "group-hover:scale-110"
                    }`}
                  />
                  {isFavorite ? "Favorited" : "Favorite"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="group"
                  onClick={handleShare}
                >
                  <Share2 className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  Share
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors duration-300">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">Fast Shipping</p>
                </div>
                <div className="text-center group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors duration-300">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">Warranty</p>
                </div>
                <div className="text-center group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors duration-300">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      {product.specs && Object.keys(product.specs).length > 0 && (
        <section className="py-12 md:py-20 relative overflow-hidden bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8 text-center animate-[slideUpFade_0.8s_ease-out_forwards]"
              style={{ opacity: 0 }}
            >
              Technical{" "}
              <span className="text-gradient-neon">Specifications</span>
            </h2>

            <div className="max-w-4xl mx-auto">
              <div className="glass-card rounded-xl border border-border/50 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {Object.entries(product.specs).map(([key, value], index) => (
                    <div
                      key={key}
                      className="p-6 border-b border-r border-border/50 last:border-b-0 even:md:border-r-0 group hover:bg-primary/5 transition-colors duration-300 animate-[slideUpFade_0.6s_ease-out_forwards]"
                      style={{
                        opacity: 0,
                        animationDelay: `${0.1 + index * 0.05}s`,
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                            {key}
                          </h3>
                          <p className="text-muted-foreground">{value}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="py-12 md:py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <h2
                className="font-display text-3xl md:text-4xl font-bold text-foreground animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0 }}
              >
                Related <span className="text-gradient-neon">Products</span>
              </h2>
              <Link
                to={`/products/${product.category}`}
                className="text-primary hover:underline flex items-center gap-2 animate-[slideUpFade_0.8s_ease-out_forwards]"
                style={{ opacity: 0, animationDelay: "0.1s" }}
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="group/product relative glass-card rounded-xl border border-border/50 hover:border-primary/50 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 animate-[slideUpFade_0.8s_ease-out_forwards]"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.2 + index * 0.1}s`,
                  }}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/product:opacity-100 rounded-xl transition-opacity duration-500" />

                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-secondary/30">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/product:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />

                    {relatedProduct.isNew && (
                      <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1 z-10">
                        <Sparkles className="w-3 h-3" />
                        New
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 relative z-10">
                    <h3 className="font-display font-semibold text-foreground mb-2 group-hover/product:text-primary transition-colors duration-300 line-clamp-2">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {relatedProduct.shortDescription}
                    </p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="text-sm font-medium">
                        {relatedProduct.rating}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Border Animation */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative overflow-hidden bg-industrial-charcoal border-t border-border">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_25s_linear_infinite]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div
            className="max-w-3xl mx-auto text-center space-y-6 animate-[slideUpFade_0.8s_ease-out_forwards]"
            style={{ opacity: 0 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Need More Information?
            </h2>
            <p className="text-lg text-muted-foreground">
              Contact our sales team for detailed specifications, custom
              configurations, and pricing information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="group relative overflow-hidden">
                <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Contact Sales
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[shimmer_2s_linear_infinite] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/products">Browse All Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal - Redesigned */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="max-w-[98vw] w-full h-[98vh] p-0 border-none rounded-none overflow-hidden bg-transparent">
          {/* Animated Background */}
          <div className="fixed inset-0 bg-gradient-to-br from-black via-black/95 to-black/90 z-40">
            {/* Animated Gradient Orbs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]" />
            <div
              className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]"
              style={{ animationDelay: "1s" }}
            />

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-[gridMove_20s_linear_infinite]" />
            </div>

            {/* Radial Gradient Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle, transparent 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.9) 100%)",
              }}
            />
          </div>

          <div className="relative w-full h-full flex flex-col lg:flex-row z-50">
            {/* Close Button - Enhanced */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 z-50 w-14 h-14 rounded-full bg-background/95 backdrop-blur-xl border-2 border-border/50 hover:border-primary/80 hover:bg-primary/20 flex items-center justify-center transition-all duration-500 shadow-2xl hover:scale-110 hover:shadow-primary/30 group/close"
              aria-label="Close lightbox"
            >
              <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/close:bg-primary/10 transition-colors duration-300" />
              <X className="w-7 h-7 relative z-10 group-hover/close:rotate-90 transition-transform duration-500" />
              <div className="absolute inset-0 rounded-full border-2 border-primary/0 group-hover/close:border-primary/50 transition-all duration-500 animate-[pulse-border_2s_ease-in-out_infinite]" />
            </button>

            {/* Thumbnail Gallery - Left Side */}
            {allImages.length > 1 && (
              <div className="hidden lg:flex flex-col items-center justify-center w-32 xl:w-40 px-4 py-8 gap-3 z-50">
                {/* Gradient Fade on Top/Bottom */}
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10" />
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10" />

                <div className="flex flex-col gap-3 overflow-y-auto scrollbar-hide py-4">
                  {allImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setLightboxImageIndex(index)}
                      className={`relative flex-shrink-0 w-20 xl:w-24 h-20 xl:h-24 rounded-xl overflow-hidden border-2 transition-all duration-500 group/thumb ${
                        lightboxImageIndex === index
                          ? "border-primary scale-110 shadow-2xl shadow-primary/50 ring-2 ring-primary/30"
                          : "border-border/50 hover:border-primary/70 opacity-70 hover:opacity-100 hover:scale-105"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                      />
                      {lightboxImageIndex === index && (
                        <>
                          <div className="absolute inset-0 bg-primary/40" />
                          <div className="absolute inset-0 border-2 border-primary/50 rounded-xl" />
                          <div className="absolute top-1 right-1 w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
                        </>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Main Image Container - Enhanced */}
            <div className="relative flex-1 w-full h-full flex items-center justify-center p-4 md:p-8 lg:p-12">
              {/* Image Frame with Glow */}
              <div className="relative max-w-full max-h-[85vh] group/image-frame">
                {/* Navigation Buttons - On Sides of Image */}
                {allImages.length > 1 && (
                  <>
                    {/* Previous Button - Left Side */}
                    <button
                      onClick={handleLightboxPrev}
                      className="absolute left-2 md:-left-6 lg:-left-8 xl:-left-10 top-1/2 -translate-y-1/2 z-50 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18 rounded-full bg-background/95 backdrop-blur-xl border-2 border-border/50 hover:border-primary/80 hover:bg-primary/20 flex items-center justify-center transition-all duration-500 shadow-2xl hover:scale-110 hover:shadow-primary/30 group/nav-prev"
                      aria-label="Previous image"
                    >
                      {/* Animated Background Ring */}
                      <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/nav-prev:bg-primary/10 transition-colors duration-300" />

                      {/* Icon with Animation */}
                      <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 relative z-10 group-hover/nav-prev:-translate-x-1 transition-transform duration-300" />

                      {/* Pulsing Border */}
                      <div className="absolute inset-0 rounded-full border-2 border-primary/0 group-hover/nav-prev:border-primary/50 transition-all duration-500" />

                      {/* Glow Effect */}
                      <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/nav-prev:bg-primary/20 blur-xl transition-all duration-500 opacity-0 group-hover/nav-prev:opacity-100" />

                      {/* Decorative Rings */}
                      <div className="absolute inset-0 rounded-full border border-primary/0 group-hover/nav-prev:border-primary/30 transition-all duration-500 scale-110" />
                      <div className="absolute inset-0 rounded-full border border-primary/0 group-hover/nav-prev:border-primary/20 transition-all duration-500 scale-125" />
                    </button>

                    {/* Next Button - Right Side */}
                    <button
                      onClick={handleLightboxNext}
                      className="absolute right-2 md:-right-6 lg:-right-8 xl:-right-10 top-1/2 -translate-y-1/2 z-50 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18 rounded-full bg-background/95 backdrop-blur-xl border-2 border-border/50 hover:border-primary/80 hover:bg-primary/20 flex items-center justify-center transition-all duration-500 shadow-2xl hover:scale-110 hover:shadow-primary/30 group/nav-next"
                      aria-label="Next image"
                    >
                      {/* Animated Background Ring */}
                      <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/nav-next:bg-primary/10 transition-colors duration-300" />

                      {/* Icon with Animation */}
                      <ChevronRight className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 relative z-10 group-hover/nav-next:translate-x-1 transition-transform duration-300" />

                      {/* Pulsing Border */}
                      <div className="absolute inset-0 rounded-full border-2 border-primary/0 group-hover/nav-next:border-primary/50 transition-all duration-500" />

                      {/* Glow Effect */}
                      <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/nav-next:bg-primary/20 blur-xl transition-all duration-500 opacity-0 group-hover/nav-next:opacity-100" />

                      {/* Decorative Rings */}
                      <div className="absolute inset-0 rounded-full border border-primary/0 group-hover/nav-next:border-primary/30 transition-all duration-500 scale-110" />
                      <div className="absolute inset-0 rounded-full border border-primary/0 group-hover/nav-next:border-primary/20 transition-all duration-500 scale-125" />
                    </button>
                  </>
                )}

                {/* Outer Glow Ring */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl blur-2xl opacity-0 group-hover/image-frame:opacity-100 transition-opacity duration-500 animate-[pulse_3s_ease-in-out_infinite]" />

                {/* Image Container */}
                <div className="relative rounded-xl overflow-hidden shadow-2xl border-2 border-border/30 bg-background/10 backdrop-blur-sm">
                  {/* Image with smooth transition */}
                  <img
                    key={lightboxImageIndex}
                    src={allImages[lightboxImageIndex]}
                    alt={`${product.name} - Image ${lightboxImageIndex + 1}`}
                    className="max-w-full max-h-[85vh] object-contain block animate-[scale-in_0.4s_ease-out]"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Corner Decorations */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover/image-frame:opacity-100 transition-opacity duration-500" />
                <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-primary/50 opacity-0 group-hover/image-frame:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-primary/50 opacity-0 group-hover/image-frame:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-primary/50 opacity-0 group-hover/image-frame:opacity-100 transition-opacity duration-500" />
              </div>
            </div>

            {/* Image Counter & Info - Enhanced */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-full bg-background/95 backdrop-blur-xl border-2 border-border/50 flex items-center gap-4 shadow-2xl group/info">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold text-foreground">
                  {lightboxImageIndex + 1}
                </span>
                <span className="text-muted-foreground">/</span>
                <span className="text-sm font-medium text-muted-foreground">
                  {allImages.length}
                </span>
              </div>
              <div className="w-px h-5 bg-border/50" />
              <span className="text-xs font-medium text-muted-foreground max-w-xs truncate">
                {product.name}
              </span>
              <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/info:bg-primary/5 transition-colors duration-300" />
            </div>

            {/* Thumbnail Strip - Mobile/Tablet (Horizontal) */}
            {allImages.length > 1 && (
              <div className="lg:hidden absolute bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-5xl w-full px-6">
                <div className="relative">
                  {/* Gradient Fade on Sides */}
                  <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black/80 to-transparent pointer-events-none z-10" />
                  <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black/80 to-transparent pointer-events-none z-10" />

                  <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide px-2">
                    {allImages.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setLightboxImageIndex(index)}
                        className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-500 group/thumb ${
                          lightboxImageIndex === index
                            ? "border-primary scale-110 shadow-2xl shadow-primary/50 ring-2 ring-primary/30"
                            : "border-border/50 hover:border-primary/70 opacity-70 hover:opacity-100 hover:scale-105"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                        />
                        {lightboxImageIndex === index && (
                          <>
                            <div className="absolute inset-0 bg-primary/40" />
                            <div className="absolute inset-0 border-2 border-primary/50 rounded-xl" />
                            <div className="absolute top-1 right-1 w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
                          </>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Keyboard Hint - Enhanced */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-background/95 backdrop-blur-xl border border-border/50 text-xs text-muted-foreground flex items-center gap-2 opacity-0 animate-[fade-in_0.5s_ease-out_1.5s_forwards] pointer-events-none shadow-lg">
              <kbd className="px-2 py-0.5 rounded bg-background border border-border/50 text-xs">
                ←
              </kbd>
              <kbd className="px-2 py-0.5 rounded bg-background border border-border/50 text-xs">
                →
              </kbd>
              <span>Navigate</span>
              <span className="text-border">•</span>
              <kbd className="px-2 py-0.5 rounded bg-background border border-border/50 text-xs">
                ESC
              </kbd>
              <span>Close</span>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default ProductDetail;
