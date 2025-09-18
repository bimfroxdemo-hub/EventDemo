import { Star, Quote, Users, Heart } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah & Michael Thompson',
      event: 'Wedding Celebration',
      rating: 5,
      text: 'Elegant Events made our dream wedding come true! Every detail was perfect, from the stunning floral arrangements to the seamless coordination. Our guests are still talking about how magical the evening was.',
      date: '2024-09-15',
    },
    {
      name: 'David Chen',
      event: 'Corporate Annual Gala',
      rating: 5,
      text: 'Outstanding professionalism and creativity. The team managed our 300-guest corporate event flawlessly. The venue transformation was incredible, and everything ran like clockwork.',
      date: '2024-08-22',
    },
    {
      name: 'Maria Rodriguez',
      event: 'Birthday Celebration',
      rating: 5,
      text: 'My 40th birthday party exceeded all expectations! The gold and black theme was executed perfectly, and the attention to detail was remarkable. Thank you for making it so special!',
      date: '2024-07-10',
    },
    {
      name: 'Jennifer & Robert Wilson',
      event: 'Wedding Reception',
      rating: 5,
      text: 'From our first consultation to the last dance, Elegant Events was with us every step of the way. They turned our vision into reality and handled everything so we could enjoy our special day.',
      date: '2024-06-30',
    },
    {
      name: 'Tech Innovations Inc.',
      event: 'Product Launch',
      rating: 5,
      text: 'The product launch event was a huge success! The modern setup, professional lighting, and seamless technology integration helped us make a lasting impression on our clients.',
      date: '2024-05-18',
    },
    {
      name: 'Amanda Foster',
      event: 'Sweet 16 Party',
      rating: 5,
      text: 'My daughter\'s sweet 16 was absolutely perfect! The team understood exactly what she wanted and delivered beyond our expectations. The decorations were stunning and age-appropriate.',
      date: '2024-04-25',
    },
  ];

  const stats = [
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Star, value: '4.9', label: 'Average Rating' },
    { icon: Heart, value: '98%', label: 'Satisfaction Rate' },
    { icon: Quote, value: '1000+', label: 'Success Stories' },
  ];

  const renderStars = (rating) => {
  return Array.from({ length: 5 }, (_, index) => (
    <Star
      key={index}
      className={`h-5 w-5 ${
        index < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
      }`}
    />
  ));
};

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-playfair font-bold text-foreground mb-6 animate-fade-in-up">
            Client <span className="block text-primary">Testimonials</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Read what our clients say about their experience with us. Every testimonial represents a successful event and a happy client family.
          </p>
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
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-gold-600 rounded-full flex items-center justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-inter">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="luxury-card hover-lift animate-fade-in h-full flex flex-col"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6 flex flex-col h-full">
                  {/* Quote */}
                  <Quote className="h-8 w-8 text-primary opacity-60 mb-4" />

                  {/* Text */}
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                    "{testimonial.text}"
                  </p>

                  {/* Stars */}
                  <div className="flex items-center mb-4">{renderStars(testimonial.rating)}</div>

                  {/* Client Info */}
                  <div className="border-t border-border pt-4 flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-gold-600/20 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-primary">{testimonial.event}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(testimonial.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="luxury-card max-w-4xl mx-auto">
            <div className="p-8 lg:p-12 text-center">
              <Quote className="h-12 w-12 text-primary opacity-60 mx-auto mb-6" />
              <blockquote className="text-2xl lg:text-3xl font-playfair text-foreground leading-relaxed mb-8">
                "Working with Elegant Events was the best decision we made for our wedding. They took all the stress away and delivered a celebration that was more beautiful than we ever imagined."
              </blockquote>
              <div className="border-t border-border pt-6">
                <div className="flex items-center justify-center space-x-1 mb-4">{renderStars(5)}</div>
                <h4 className="text-xl font-semibold text-foreground mb-2">Emma & James Mitchell</h4>
                <p className="text-primary font-medium">Luxury Garden Wedding • September 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories by Category */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-6">Success Stories by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how we've helped clients across different types of events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                category: 'Weddings',
                count: '250+',
                satisfaction: '99%',
                description: 'Dream weddings brought to life with perfect planning and execution.',
              },
              {
                category: 'Corporate Events',
                count: '150+',
                satisfaction: '98%',
                description: 'Professional corporate events that enhance brand image and engagement.',
              },
              {
                category: 'Special Celebrations',
                count: '200+',
                satisfaction: '97%',
                description: 'Milestone birthdays, anniversaries, and personal celebrations.',
              },
            ].map((category, index) => (
              <div
                key={category.category}
                className="luxury-card hover-lift text-center animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="p-8">
                  <h3 className="text-2xl font-playfair font-bold text-foreground mb-4">{category.category}</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-2xl font-bold text-primary">{category.count}</div>
                      <div className="text-sm text-muted-foreground">Events</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">{category.satisfaction}</div>
                      <div className="text-sm text-muted-foreground">Satisfaction</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{category.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-gold-600 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">Ready to Create Your Own Success Story?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join hundreds of satisfied clients who trusted us with their special moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-300 hover:scale-105">
              Share Your Experience
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-300 hover:scale-105">
              Plan Your Event
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
