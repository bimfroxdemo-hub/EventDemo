import { NavLink } from "react-router-dom";
import { Heart, Building, Gift, Music, Presentation, MapPin, Camera, Utensils, Palette } from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: Heart,
      title: "Wedding Planning",
      description: "Complete wedding planning services from engagement to honeymoon, creating your perfect day with attention to every detail.",
      features: ["Venue Selection", "Vendor Coordination", "Timeline Management", "Day-of Coordination"],
      color: "from-rose-400 to-rose-600",
    },
    {
      icon: Building,
      title: "Corporate Events",
      description: "Professional corporate events that enhance your brand image and create meaningful business connections.",
      features: ["Conference Planning", "Product Launches", "Team Building", "Awards Ceremonies"],
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Gift,
      title: "Birthday Celebrations",
      description: "Memorable birthday parties for all ages, from intimate gatherings to grand celebrations.",
      features: ["Theme Development", "Entertainment Booking", "Custom Decorations", "Party Favors"],
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: Music,
      title: "Concerts & Shows",
      description: "Full-scale concert and entertainment event production with professional sound and lighting.",
      features: ["Stage Management", "Sound Systems", "Artist Coordination", "Audience Management"],
      color: "from-orange-400 to-orange-600",
    },
    {
      icon: Presentation,
      title: "Exhibitions",
      description: "Trade shows and exhibitions that showcase your products and services in the best light.",
      features: ["Booth Design", "Display Setup", "Marketing Materials", "Lead Generation"],
      color: "from-green-400 to-green-600",
    },
    {
      icon: MapPin,
      title: "Destination Events",
      description: "Exotic destination events and retreats that combine adventure with celebration.",
      features: ["Location Scouting", "Travel Coordination", "Local Partnerships", "Cultural Integration"],
      color: "from-teal-400 to-teal-600",
    },
  ];

  const addOnServices = [
    {
      icon: Camera,
      title: "Photography & Videography",
      description: "Professional photography and videography services to capture every precious moment.",
    },
    {
      icon: Utensils,
      title: "Catering Services",
      description: "Exquisite catering options from intimate dinners to grand buffets with diverse cuisines.",
    },
    {
      icon: Palette,
      title: "Decoration & Design",
      description: "Custom decoration and design services that transform any space into a magical venue.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <h1 className="text-4xl lg:text-6xl font-playfair font-bold text-foreground mb-6 animate-fade-in-up">
            Our Premium
            <span className="block text-primary">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            From intimate gatherings to grand celebrations, we offer comprehensive event management services tailored to your unique vision and requirements.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-6">
              Event Management Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive event planning and management services for every occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <div
                key={service.title}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden p-6 hover:shadow-2xl transition duration-300 animate-fade-in [animation-delay:${index * 100}ms]`}
              >
                <div className="text-center">
                  <div
                    className={`mx-auto w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center mb-4`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2 text-left">
                  <h4 className="font-semibold text-foreground">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <NavLink
                  to="/contact"
                  className="mt-6 block w-full text-center border border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
                >
                  Learn More
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-on Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-6">
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enhance your event with our premium add-on services for a complete experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {addOnServices.map((service, index) => (
              <div
                key={service.title}
                className={`bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300 animate-fade-in [animation-delay:${index * 200}ms]`}
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-gold-600 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-playfair font-semibold text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                <NavLink
                  to="/contact"
                  className="block w-full text-center border border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
                >
                  Get Quote
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-6">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A streamlined approach to ensure your event exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "We meet to understand your vision, requirements, and budget." },
              { step: "02", title: "Planning", description: "Detailed planning with timeline, vendors, and logistics coordination." },
              { step: "03", title: "Execution", description: "Professional execution with our experienced team managing every detail." },
              { step: "04", title: "Follow-up", description: "Post-event follow-up to ensure satisfaction and gather feedback." },
            ].map((item, index) => (
              <div key={item.step} className={`text-center animate-fade-in [animation-delay:${index * 150}ms]`}>
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-gold-600 rounded-full flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <h3 className="text-xl font-playfair font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-gold-600 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">Ready to Start Planning?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss your event requirements and create something extraordinary together.
          </p>
          <NavLink
            to="/contact"
            className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 hover:scale-105"
          >
            Get Started Today
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Services;
