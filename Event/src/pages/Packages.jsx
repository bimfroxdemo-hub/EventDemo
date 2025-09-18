import { Check, Star, Crown, Diamond } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Basic',
      icon: Star,
      price: '$2,999',
      description: 'Perfect for intimate gatherings and small celebrations',
      color: 'from-blue-400 to-blue-600',
      features: [
        'Event planning consultation',
        'Venue selection assistance',
        'Basic decoration package',
        'Timeline management',
        'Day-of coordination',
        'Up to 50 guests',
        'Basic sound system',
        'Photography consultation',
      ],
      popular: false,
    },
    {
      name: 'Premium',
      icon: Crown,
      price: '$5,999',
      description: 'Comprehensive event management for memorable celebrations',
      color: 'from-primary to-gold-600',
      features: [
        'Everything in Basic package',
        'Premium venue options',
        'Custom decoration design',
        'Professional lighting',
        'Complete vendor coordination',
        'Up to 150 guests',
        'Premium sound & AV system',
        '6-hour photography coverage',
        'Catering coordination',
        'Guest management',
        'Rehearsal coordination',
      ],
      popular: true,
    },
    {
      name: 'Luxury',
      icon: Diamond,
      price: '$12,999',
      description: 'Ultimate luxury experience with white-glove service',
      color: 'from-purple-400 to-purple-600',
      features: [
        'Everything in Premium package',
        'Exclusive luxury venues',
        'Bespoke decoration & design',
        'Professional entertainment booking',
        'Luxury transportation',
        'Unlimited guests',
        'Complete multimedia setup',
        'Full-day photography & videography',
        'Premium catering service',
        'Personal event concierge',
        'Post-event cleanup',
        'Gift coordination service',
        'Welcome reception',
      ],
      popular: false,
    },
  ];

  const addOns = [
    { name: 'Professional Photography', description: 'High-quality photography to capture every moment', price: 'From $800' },
    { name: 'Premium Catering', description: 'Gourmet catering with diverse menu options', price: 'From $45/person' },
    { name: 'Luxury Decorations', description: 'Premium floral arrangements and custom decorations', price: 'From $1,200' },
    { name: 'Entertainment Services', description: 'Live music, DJ services, and professional entertainment', price: 'From $600' },
    { name: 'Transportation', description: 'Luxury transportation for guests and wedding party', price: 'From $400' },
    { name: 'Videography', description: 'Professional videography and editing services', price: 'From $1,200' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-playfair font-bold text-foreground mb-6 animate-fade-in-up">
            Event <span className="block text-primary">Packages</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Choose from our carefully crafted packages designed to meet every budget and requirement, each delivering exceptional value and unforgettable experiences.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={`bg-white dark:bg-muted rounded-2xl shadow-xl p-6 relative animate-fade-in [animation-delay:${index * 200}ms] 
              ${pkg.popular ? 'ring-2 ring-primary shadow-2xl scale-105' : ''}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-gold-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center pb-4">
                <div className={`mx-auto w-16 h-16 bg-gradient-to-r ${pkg.color} rounded-full flex items-center justify-center mb-4`}>
                  <pkg.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-playfair font-bold">{pkg.name}</h3>
                <p className="text-muted-foreground mt-2">{pkg.description}</p>
                <div className="mt-6">
                  <span className="text-4xl font-playfair font-bold">{pkg.price}</span>
                  <span className="text-muted-foreground ml-2">per event</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-primary to-gold-600 text-white shadow-lg hover:shadow-gold-500/25'
                    : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                }`}
              >
                Choose {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">Enhance Your Package</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Customize your event with our premium add-on services for the perfect celebration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {addOns.map((addon) => (
              <div key={addon.name} className="bg-white dark:bg-muted rounded-2xl shadow-md p-6 text-left animate-fade-in [animation-delay:${index * 100}ms]">
                <h3 className="text-lg font-playfair font-semibold mb-2">{addon.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{addon.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold">{addon.price}</span>
                  <button className="border border-primary text-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition">
                    Add to Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">Package Comparison</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Compare our packages to find the perfect fit for your event needs.
          </p>

          <div className="overflow-x-auto bg-white dark:bg-muted rounded-2xl shadow-md max-w-5xl mx-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-4">Features</th>
                  <th className="text-center p-4">Basic</th>
                  <th className="text-center p-4 text-primary">Premium</th>
                  <th className="text-center p-4">Luxury</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  ['Guest Capacity', 'Up to 50', 'Up to 150', 'Unlimited'],
                  ['Planning Hours', '20 hours', '40 hours', '80+ hours'],
                  ['Venue Options', 'Basic venues', 'Premium venues', 'Luxury venues'],
                  ['Photography', 'Consultation', '6 hours', 'Full day'],
                  ['Videography', '❌', '❌', '✅'],
                  ['Decoration', 'Basic', 'Custom', 'Bespoke'],
                  ['Entertainment', '❌', 'Coordination', 'Full booking'],
                  ['Catering', '❌', 'Coordination', 'Premium service'],
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-muted/30">
                    <td className="p-4 font-medium">{row[0]}</td>
                    <td className="p-4 text-center text-muted-foreground">{row[1]}</td>
                    <td className="p-4 text-center text-primary font-medium">{row[2]}</td>
                    <td className="p-4 text-center text-muted-foreground">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-gold-600 text-white text-center">
        <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">Need a Custom Package?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
          Every event is unique. Let's create a custom package that perfectly fits your vision and budget.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition">
            Get Custom Quote
          </button>
          <button className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 transition">
            Schedule Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Packages;
