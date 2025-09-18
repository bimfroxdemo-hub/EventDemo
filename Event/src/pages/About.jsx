import { Users, Target, Eye, Award, Heart, Star } from "lucide-react";
import heroImage from '../assets/e1.jpg';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description:
        "We pour our heart into every event, ensuring each celebration reflects your unique story.",
    },
    {
      icon: Star,
      title: "Excellence",
      description:
        "Committed to delivering exceptional quality in every aspect of event planning and execution.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Working closely with our clients to bring their vision to life through seamless teamwork.",
    },
    {
      icon: Award,
      title: "Innovation",
      description:
        "Constantly evolving our approach with creative solutions and cutting-edge event trends.",
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & Creative Director",
      description:
        "15+ years of luxury event planning, Sarah leads our creative vision.",
      image: heroImage,
    },
    {
      name: "Michael Chen",
      role: "Operations Manager",
      description:
        "Ensures flawless execution of every event with meticulous detail.",
      image: heroImage,
    },
    {
      name: "Emily Rodriguez",
      role: "Senior Event Coordinator",
      description:
        "Specializes in weddings and has coordinated over 200 successful celebrations.",
      image: heroImage,
    },
    {
      name: "David Thompson",
      role: "Corporate Events Specialist",
      description:
        "Brings corporate events to life with strategic expertise.",
      image: heroImage,
    },
  ];

  return (
    <div className="min-h-screen pt-20 bg-white text-gray-800">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-yellow-100 via-white to-white text-center relative">
        <h1 className="text-5xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
          About <span className="text-yellow-500">Elegant Events</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed animate-fade-in-up [animation-delay:200ms]">
          Founded on the belief that every celebration deserves perfection, we
          turn ordinary moments into extraordinary memories.
        </p>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow-500 rounded-full"></div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-yellow-500">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              Elegant Events was born from a simple vision: to create
              celebrations that go beyond expectations. Founded in 2014, we
              started with a single wedding and have since grown into a trusted
              luxury event firm.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we craft unforgettable experiences for weddings, corporate
              events, and milestone celebrations — blending creativity,
              professionalism, and precision.
            </p>
          </div>

          <img
            src={heroImage}
            alt="Our Story"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="bg-gray-50 rounded-2xl p-10 text-center hover:shadow-xl hover:scale-105 transition-all duration-300">
            <img
              src={heroImage}
              alt="Our Mission"
              className="w-full h-64 object-cover rounded-xl mb-6"
            />
            <div className="mx-auto w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-6 shadow-md">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-yellow-500">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To create extraordinary experiences by combining innovation,
              meticulous planning, and personalized service.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gray-50 rounded-2xl p-10 text-center hover:shadow-xl hover:scale-105 transition-all duration-300">
            <img
              src={heroImage}
              alt="Our Vision"
              className="w-full h-64 object-cover rounded-xl mb-6"
            />
            <div className="mx-auto w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-6 shadow-md">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-yellow-500">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To be the premier luxury event company, creating magical moments
              that bring people together.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl font-bold text-yellow-500 mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((value) => (
              <div
                key={value.title}
                className="group bg-white rounded-xl p-8 shadow-md hover:shadow-xl hover:bg-yellow-50 transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-yellow-500 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-yellow-500 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl font-bold text-yellow-500 mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 mx-auto rounded-full object-cover mb-6 border-2 border-yellow-500"
                />
                <h3 className="text-xl font-semibold text-yellow-500">
                  {member.name}
                </h3>
                <p className="text-gray-500 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
