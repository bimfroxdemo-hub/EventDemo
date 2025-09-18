import { Calendar, Clock, User, ArrowRight, Tag } from 'lucide-react';
import heroImage from '../assets/e1.jpg';
import corporateImage from '../assets/e1.jpg';
import birthdayImage from '../assets/e1.jpg';

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: "2025 Wedding Trends: What's Hot in Luxury Celebrations",
    excerpt:
      'Discover the latest trends in luxury wedding planning for 2025, from sustainable celebrations to innovative technology integration.',
    image: heroImage,
    author: 'Sarah Johnson',
    date: '2024-12-15',
    readTime: '8 min read',
    category: 'Wedding Trends',
    tags: ['Weddings', 'Trends', 'Luxury', '2025'],
  };

  const blogPosts = [
    {
      id: 2,
      title: 'Corporate Event Planning: Creating Memorable Business Experiences',
      excerpt:
        'Learn how to plan corporate events that enhance your brand image and create lasting impressions on clients and employees.',
      image: corporateImage,
      author: 'Michael Chen',
      date: '2024-12-10',
      readTime: '6 min read',
      category: 'Corporate Events',
      tags: ['Corporate', 'Business', 'Planning'],
    },
    {
      id: 3,
      title: 'Budget-Friendly Event Planning: Luxury on a Budget',
      excerpt:
        'Discover how to create stunning events without breaking the bank. Expert tips for maximizing your event budget.',
      image: birthdayImage,
      author: 'Emily Rodriguez',
      date: '2024-12-05',
      readTime: '5 min read',
      category: 'Planning Tips',
      tags: ['Budget', 'Tips', 'Planning'],
    },
    {
      id: 4,
      title: 'Seasonal Event Decorations: Spring Wedding Inspirations',
      excerpt:
        'Explore beautiful spring decoration ideas that will make your wedding celebration fresh, vibrant, and memorable.',
      image: heroImage,
      author: 'Sarah Johnson',
      date: '2024-11-28',
      readTime: '7 min read',
      category: 'Decorations',
      tags: ['Decorations', 'Spring', 'Weddings'],
    },
    {
      id: 5,
      title: 'The Art of Guest Experience: Making Every Moment Count',
      excerpt:
        'Learn how to create exceptional guest experiences that will have your attendees talking about your event for years.',
      image: corporateImage,
      author: 'David Thompson',
      date: '2024-11-20',
      readTime: '6 min read',
      category: 'Guest Experience',
      tags: ['Guest Experience', 'Hospitality', 'Events'],
    },
    {
      id: 6,
      title: 'Destination Events: Planning the Perfect Getaway Celebration',
      excerpt:
        'Everything you need to know about planning destination events, from location scouting to logistics management.',
      image: birthdayImage,
      author: 'Emily Rodriguez',
      date: '2024-11-15',
      readTime: '9 min read',
      category: 'Destination Events',
      tags: ['Destination', 'Travel', 'Planning'],
    },
    {
      id: 7,
      title: 'Technology in Events: Digital Innovation for Modern Celebrations',
      excerpt:
        'Explore how technology is revolutionizing event planning and guest experiences in the digital age.',
      image: corporateImage,
      author: 'Michael Chen',
      date: '2024-11-08',
      readTime: '7 min read',
      category: 'Technology',
      tags: ['Technology', 'Innovation', 'Digital'],
    },
    {
      id: 8,
      title: 'Sustainable Event Planning: Eco-Friendly Celebrations',
      excerpt:
        'Learn how to plan beautiful, memorable events while minimizing environmental impact and promoting sustainability.',
      image: heroImage,
      author: 'Sarah Johnson',
      date: '2024-11-01',
      readTime: '6 min read',
      category: 'Sustainability',
      tags: ['Sustainability', 'Eco-Friendly', 'Green Events'],
    },
  ];

  const categories = [
    'Wedding Trends',
    'Corporate Events',
    'Planning Tips',
    'Decorations',
    'Guest Experience',
    'Destination Events',
    'Technology',
    'Sustainability',
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <h1 className="text-4xl lg:text-6xl font-playfair font-bold text-foreground mb-6 animate-fade-in-up">
            Event Planning
            <span className="block text-primary">Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Stay updated with the latest trends, tips, and insights in event planning. Expert advice from our experienced team.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-4">
              Featured Article
            </h2>
            <p className="text-lg text-muted-foreground">Our latest insights and trends in event management</p>
          </div>

          <div className="luxury-card hover-lift overflow-hidden max-w-4xl mx-auto rounded-xl shadow-md bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="aspect-video lg:aspect-square relative overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Featured
                </span>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>

                <span className="text-primary font-semibold mb-3">{featuredPost.category}</span>
                <h3 className="text-2xl lg:text-3xl font-playfair font-bold text-foreground mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{featuredPost.excerpt}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>by {featuredPost.author}</span>
                  </div>
                  <button className="inline-flex items-center bg-gradient-to-r from-primary to-gold-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:from-gold-600 hover:to-primary transition-all duration-300">
                    Read Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h3 className="text-xl font-playfair font-semibold text-foreground mb-6">Browse by Category</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="flex items-center border border-primary text-primary px-4 py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Tag className="h-4 w-4 mr-2" />
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-foreground mb-6">Latest Articles</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert tips, trends, and insights to help you plan unforgettable events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div
                key={post.id}
                className={`luxury-card hover-lift overflow-hidden rounded-xl shadow-md bg-white flex flex-col animate-fade-in`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 bg-primary/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-playfair font-semibold text-foreground mb-3 flex-grow leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <button className="px-4 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all duration-300">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="inline-flex items-center bg-gradient-to-r from-primary to-gold-600 text-white px-8 py-4 rounded-lg font-semibold shadow-md hover:from-gold-600 hover:to-primary transition-all duration-300">
              Load More Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-primary to-gold-600 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6">Stay Updated with Event Planning Tips</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Subscribe to our newsletter and get the latest event planning insights delivered to your inbox.
          </p>

          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <button className="px-6 py-3 rounded-lg bg-white/10 backdrop-blur-sm text-white font-semibold hover:bg-white/20 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
