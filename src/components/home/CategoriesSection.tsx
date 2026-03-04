import { Link } from "react-router-dom";
import {
  Factory,
  Wrench,
  Ruler,
  Package,
  Power,
  Lightbulb,
} from "lucide-react";

const categories = [
  {
    icon: Factory,
    title: "Industrial Machinery",
    description: "CNC machines, compressors, motors, and heavy equipment",
    href: "/products/machinery",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Wrench,
    title: "Industrial Equipment",
    description: "Pumps, controllers, workshop tools, and accessories",
    href: "/products/equipment",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Ruler,
    title: "Tools & Measuring",
    description: "Precision instruments, gauges, and diagnostic devices",
    href: "/products/tools",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Package,
    title: "Components & Parts",
    description: "Motors, pumps, circuit boards, and hardware modules",
    href: "/products/components",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Power,
    title: "Electrical Equipment",
    description: "Power systems, network equipment, and controllers",
    href: "/products/electrical",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Lightbulb,
    title: "Specialty Tech",
    description: "Specialized gadgets and niche technology devices",
    href: "/products/specialty",
    color: "from-accent/20 to-accent/5",
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Product <span className="text-gradient-neon">Categories</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of industrial machinery, equipment,
            and technology solutions
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.href}
              to={category.href}
              className="group category-tile glass-card neon-edge overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <category.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {category.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center text-primary text-sm font-medium">
                  <span>Explore</span>
                  <svg
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform"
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
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
