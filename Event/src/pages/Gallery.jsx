import { useState } from "react";
import { NavLink } from "react-router-dom";
import heroImage from "../assets/e1.jpg";
import corporateImage from "../assets/e2.jpg";
import birthdayImage from "../assets/e1.jpg";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Wedding", "Corporate", "Birthday", "Concert"];

  const galleryItems = [
    {
      id: 1,
      image: heroImage,
      title: "Elegant Garden Wedding",
      category: "Wedding",
      description:
        "A stunning outdoor wedding celebration with gold and white theme.",
    },
    {
      id: 2,
      image: corporateImage,
      title: "Corporate Annual Gala",
      category: "Corporate",
      description: "Professional corporate event with modern staging and lighting.",
    },
    {
      id: 3,
      image: birthdayImage,
      title: "Luxury Birthday Celebration",
      category: "Birthday",
      description: "An elegant birthday party with premium decorations.",
    },
    {
      id: 4,
      image: heroImage,
      title: "Beach Wedding Ceremony",
      category: "Wedding",
      description: "Romantic beachside wedding with sunset backdrop.",
    },
    {
      id: 5,
      image: corporateImage,
      title: "Product Launch Event",
      category: "Corporate",
      description: "High-tech product launch with interactive displays.",
    },
    {
      id: 6,
      image: birthdayImage,
      title: "Sweet 16 Celebration",
      category: "Birthday",
      description: "Glamorous sweet sixteen party with gold accents.",
    },
    {
      id: 7,
      image: heroImage,
      title: "Live Concert Production",
      category: "Concert",
      description: "Full-scale concert with professional sound and lighting.",
    },
    {
      id: 8,
      image: corporateImage,
      title: "Conference & Networking",
      category: "Corporate",
      description: "Business conference with networking opportunities.",
    },
    {
      id: 9,
      image: birthdayImage,
      title: "Milestone Birthday Party",
      category: "Birthday",
      description: "Sophisticated milestone birthday celebration.",
    },
  ];

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-playfair font-bold text-foreground mb-6 animate-fade-in-up">
              Event
              <span className="block text-primary">Gallery</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up [animation-delay:200ms]">
              Explore our portfolio of stunning events and celebrations that
              showcase our expertise in creating unforgettable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-yellow-500 text-white shadow-lg"
                    : "border border-primary text-primary hover:bg-primary hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transform transition duration-500 hover:-translate-y-2 animate-fade-in`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-video relative overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-playfair font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-sm rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="bg-yellow-500 hover:from-yellow-600 hover:to-primary text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105">
              Load More Events
            </button>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-6">
                Event Highlights
              </h2>
              <p className="text-lg text-muted-foreground">
                Watch our event highlights and see the magic unfold.
              </p>
            </div>

            <div className="aspect-video bg-gradient-to-br from-primary/20 to-yellow-600/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-playfair font-semibold text-foreground mb-2">
                  Event Showcase Reel
                </h3>
                <p className="text-muted-foreground">
                  Coming Soon - Professional event videography
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Events Completed" },
              { number: "1000+", label: "Happy Clients" },
              { number: "50+", label: "Venues Partnered" },
              { number: "10+", label: "Years Experience" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl lg:text-4xl font-playfair font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-inter">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-yellow-500 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">
            Ready to Create Your Own Masterpiece?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let us help you create an event that will be remembered for years to
            come.
          </p>
          <NavLink
            to="/contact"
            className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 hover:scale-105 inline-block"
          >
            Start Planning
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
