import { Star, Quote, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Michael Chen",
    role: "Operations Manager",
    company: "Global Manufacturing Inc.",
    location: "Singapore",
    rating: 5,
    text: "DEMAI provided exceptional service from start to finish. The CNC milling machine we purchased exceeded our expectations in precision and reliability. Their technical support team was always available to assist us.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Procurement Director",
    company: "Tech Industries Ltd.",
    location: "United Kingdom",
    rating: 5,
    text: "Outstanding quality and professional documentation. Every piece of equipment came with complete compliance paperwork, making our bank verification process smooth and hassle-free. Highly recommended!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    id: 3,
    name: "Robert Martinez",
    role: "Factory Manager",
    company: "Industrial Solutions Co.",
    location: "Mexico",
    rating: 5,
    text: "The laser cutter we sourced through DEMAI has transformed our production capabilities. Excellent quality, on-time delivery, and the technical consulting service was invaluable for our team.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
  },
  {
    id: 4,
    name: "Emma Thompson",
    role: "Supply Chain Manager",
    company: "Advanced Manufacturing Group",
    location: "Australia",
    rating: 5,
    text: "Working with DEMAI has been a game-changer. Their global sourcing network gave us access to premium equipment at competitive prices. The compliance-ready documentation saved us weeks of paperwork.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
  },
  {
    id: 5,
    name: "James Wilson",
    role: "Technical Director",
    company: "Precision Engineering Systems",
    location: "Canada",
    rating: 5,
    text: "Reliable, professional, and trustworthy. DEMAI delivered exactly what they promised. The hydraulic press we purchased is still performing flawlessly after 2 years of heavy use.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
  },
  {
    id: 6,
    name: "Li Wei",
    role: "Production Supervisor",
    company: "Manufacturing Excellence Corp.",
    location: "China",
    rating: 5,
    text: "Excellent communication throughout the entire process. DEMAI helped us navigate international shipping complexities and ensured all customs documentation was properly prepared. Top-tier service!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Li",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[gridMove_20s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Client <span className="text-gradient-neon">Testimonials</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            See what our clients say about working with DEMAI
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative glass-card rounded-2xl p-8 md:p-12 border border-border/50 hover:border-primary/50 transition-all duration-500 group/testimonial">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center opacity-50 group-hover/testimonial:opacity-100 transition-opacity duration-500">
              <Quote className="w-8 h-8 text-primary" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-6 justify-center">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-primary fill-primary animate-[slideUpFade_0.5s_ease-out_forwards]"
                    style={{
                      opacity: 0,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p
                key={currentIndex}
                className="text-lg md:text-xl text-foreground mb-8 text-center leading-relaxed animate-[fadeIn_0.5s_ease-out_forwards]"
              >
                "{testimonials[currentIndex].text}"
              </p>

              {/* Author Info */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8 border-t border-border/50">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full border-2 border-primary/30 group-hover/testimonial:border-primary/60 transition-colors duration-500"
                />
                <div className="text-center md:text-left">
                  <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </h3>
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[currentIndex].role}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[currentIndex].company} •{" "}
                    {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-primary w-8 scale-110"
                  : "bg-border hover:bg-primary/50"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-secondary border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center group/arrow"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-5 h-5 text-foreground group-hover/arrow:text-primary transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-secondary border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center group/arrow"
            aria-label="Next testimonial"
          >
            <svg
              className="w-5 h-5 text-foreground group-hover/arrow:text-primary transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Additional Testimonials Grid (Desktop) */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mt-12">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`group/card relative glass-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 ${
                index === 0
                  ? "animate-[slideUpFade_0.8s_ease-out_forwards]"
                  : ""
              }`}
              style={{
                opacity: index === 0 ? 0 : 1,
                animationDelay: index === 0 ? "0.1s" : undefined,
              }}
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover/card:opacity-100 rounded-xl transition-opacity duration-500" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3 group-hover/card:text-foreground transition-colors duration-300 relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 relative z-10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full border border-primary/30"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
