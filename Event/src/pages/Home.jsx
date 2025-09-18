import { ArrowRight, Star, Users, Calendar, Award } from "lucide-react";
import { NavLink } from "react-router-dom";
import heroImage from "../assets/Gemini_Generated_Image_jay0u6jay0u6jay0.png";

const Home = () => {
  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Calendar, value: "1000+", label: "Events Organized" },
    { icon: Star, value: "4.9", label: "Average Rating" },
    { icon: Award, value: "10+", label: "Years Experience" },
  ];

  const services = [
    {
      title: "Wedding Planning",
      description:
        "Create your perfect wedding day with our comprehensive planning services.",
      image: heroImage,
    },
    {
      title: "Corporate Events",
      description: "Professional corporate events that make lasting impressions.",
      image: heroImage,
    },
    {
      title: "Birthday Celebrations",
      description:
        "Memorable birthday parties tailored to your unique style.",
      image: heroImage,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6 animate-fade-in-up">
            Transform Your
            <span className="block bg-yellow-500 bg-clip-text text-transparent">
              Special Moments
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Creating unforgettable experiences with luxury event management
            services that exceed expectations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up [animation-delay:400ms]">
            <NavLink
              to="/contact"
              className="flex items-center justify-center bg-yellow-500 hover:from-yellow-600 hover:to-primary text-white font-semibold px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105"
            >
              Plan Your Event
              <ArrowRight className="ml-2 h-5 w-5" />
            </NavLink>

            <NavLink
              to="/gallery"
              className="flex items-center justify-center border-2 border-white/30 bg-white text-black hover:bg-white/10 font-semibold px-8 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105"
            >
              View Portfolio
            </NavLink>
          </div>
        </div>

      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mx-auto w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-inter">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-playfair font-bold text-foreground mb-6">
              Creating Extraordinary
              <span className="block text-primary">Experiences</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 10 years of expertise in luxury event management, we
              specialize in transforming your vision into reality. From intimate
              gatherings to grand celebrations, every detail is crafted with
              precision and elegance.
            </p>
          </div>

          <div className="text-center">
            <NavLink
              to="/about"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105"
            >
              Learn More About Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </NavLink>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-playfair font-bold text-foreground mb-6">
              Our Premium
              <span className="block text-primary">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From weddings to corporate events, we offer comprehensive event
              management services tailored to your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transform transition duration-500 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-playfair font-semibold">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <NavLink
              to="/services"
              className="inline-flex items-center justify-center bg-yellow-500 hover:from-yellow-600 hover:to-primary text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105"
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </NavLink>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-yellow-500 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-playfair font-bold mb-6">
            Ready to Plan Your Perfect Event?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss your vision and create an unforgettable experience
            together.
          </p>
          <NavLink
            to="/contact"
            className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105"
          >
            Start Planning Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;
