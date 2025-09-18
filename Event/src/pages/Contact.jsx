import { MapPin, Phone, MessageCircle, Clock, Mail } from 'lucide-react';

const Contact = () => {
  const phoneNumber = "+919537766568";
  const whatsappNumber = "9537766568";
  const whatsappMessage = "Hello, I want to inquire about your event management services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: phoneNumber,
      action: () => window.open(`tel:${phoneNumber}`, '_self'),
      buttonText: "Call Now"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "+91 9537766568",
      action: () => window.open(whatsappUrl, '_blank'),
      buttonText: "Chat on WhatsApp"
    },
    {
      icon: Mail,
      title: "Email",
      content: "ankitmaurya9537@gmail.com",
      action: () => window.open("ankitmaurya9537@gmail.com", '_self'),
      buttonText: "Send Email"
    },
    {
      icon: MapPin,
      title: "Address",
      content: "surat City, udhan 10001",
      action: () =>
        window.open(
          "https://maps.google.com/maps?q=123+Event+Plaza+Downtown+City+NY",
          "_blank"
        ),
      buttonText: "Get Directions"
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
    { day: "Sunday", hours: "Closed" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/20 to-background pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-yellow-100/20 to-primary/10 text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-6xl font-playfair font-bold mb-6 animate-fade-in-up bg-yellow-500 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Ready to create your dream event? Contact us today for a personalized quote and let's bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-playfair font-bold mb-6 text-foreground">
                Let's Start Planning Your Event
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We're here to help you create unforgettable memories. Get in touch with us through any of the following methods, and our team will respond within 24 hours.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-background border border-yellow-200/40 rounded-xl shadow-md hover:shadow-lg hover:border-yellow-400/60 transition-all duration-300 p-6 text-center flex flex-col items-center"
                >
                  <div className="p-3 rounded-full bg-gradient-to-br from-primary/10 to-yellow-100/20 mb-4">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{info.content}</p>
                  <button
                    onClick={info.action}
                    className="px-4 py-2 rounded-lg bg-yellow-500 hover:from-yellow-600 hover:to-primary text-white font-semibold shadow-md transition-all duration-300 hover:scale-105"
                  >
                    {info.buttonText}
                  </button>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-background border border-yellow-200/50 rounded-xl shadow-sm p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Business Hours</h3>
              </div>
              <div className="space-y-2">
                {businessHours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-2 border-b border-yellow-100/50 last:border-0"
                  >
                    <span className="text-muted-foreground">{schedule.day}</span>
                    <span className="font-medium text-foreground">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-playfair font-bold mb-4 text-foreground">
                Visit Our Office
              </h2>
              <p className="text-muted-foreground">
                Located in the heart of downtown, our office is easily accessible and we welcome you to visit us for a consultation.
              </p>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-yellow-200/40 shadow-md">
              <div className="relative h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74844097932681"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* CTA */}
            <div className="rounded-xl bg-yellow-500 text-white shadow-lg p-8 text-center">
              <h3 className="text-2xl font-playfair font-bold mb-4">
                Ready to Get Started?
              </h3>
              <p className="mb-6 opacity-90">
                Contact us now for a free consultation and personalized quote for your event.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.open(whatsappUrl, '_blank')}
                  className="flex items-center justify-center px-5 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-medium transition-all duration-300"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp Us
                </button>
                <button
                  onClick={() => window.open(`tel:${phoneNumber}`, '_self')}
                  className="flex items-center justify-center px-5 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-medium transition-all duration-300"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
