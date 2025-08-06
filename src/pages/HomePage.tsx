import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, Globe, CheckCircle, Star, Play, Calendar, MapPin } from 'lucide-react';

const HomePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon for your free consultation.');
    setFormData({ name: '', email: '', phone: '', destination: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Your Gateway to <span className="text-yellow-300">Global Education</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Expert guidance for Bangladeshi students seeking world-class education abroad. 
                From application to visa, we're with you every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/apply"
                  className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg"
                >
                  Start Your Journey Today
                </Link>
                <button className="flex items-center justify-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-all">
                  <Play className="h-5 w-5" />
                  <span>Watch Success Stories</span>
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">5000+</div>
                  <div className="text-blue-100">Students Placed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">200+</div>
                  <div className="text-blue-100">Partner Universities</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">95%</div>
                  <div className="text-blue-100">Visa Success Rate</div>
                </div>
              </div>
            </div>

            {/* Consultation Form */}
            <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-2 text-center">Book Your Free Consultation</h3>
              <p className="text-gray-600 text-center mb-6">Get expert advice tailored to your goals</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <select
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Preferred Destination</option>
                  <option value="uk">United Kingdom</option>
                  <option value="usa">United States</option>
                  <option value="canada">Canada</option>
                  <option value="australia">Australia</option>
                  <option value="japan">Japan</option>
                  <option value="malaysia">Malaysia</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Book Free Consultation
                </button>
              </form>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                No spam, guaranteed. Your information is 100% secure with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Study Abroad Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From initial counseling to post-arrival support, we provide end-to-end assistance for your study abroad journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Free Career Counseling',
                description: 'Expert guidance to choose the right course and university based on your background and goals.',
                icon: Users,
                color: 'bg-blue-500'
              },
              {
                title: 'University Applications',
                description: 'Complete assistance with applications, documentation, and admission procedures.',
                icon: Award,
                color: 'bg-teal-500'
              },
              {
                title: 'Visa Processing',
                description: 'End-to-end visa support with 95% success rate and expert guidance.',
                icon: Globe,
                color: 'bg-orange-500'
              },
              {
                title: 'IELTS/TOEFL Coaching',
                description: 'Comprehensive test preparation with experienced instructors and proven methods.',
                icon: CheckCircle,
                color: 'bg-purple-500'
              },
              {
                title: 'SOP & Essay Writing',
                description: 'Professional assistance with statement of purpose and application essays.',
                icon: Star,
                color: 'bg-green-500'
              },
              {
                title: 'Post-Arrival Support',
                description: 'Accommodation, SIM cards, and orientation support in your destination country.',
                icon: MapPin,
                color: 'bg-red-500'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow group">
                <div className={`${service.color} w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <Link to="/services" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Study Destinations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore world-class education opportunities in top destinations preferred by Bangladeshi students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                country: 'United Kingdom',
                description: 'World-renowned universities, shorter course duration, and post-study work opportunities.',
                image: 'https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=800',
                universities: '150+ Universities',
                duration: '1-3 Years',
                path: '/destinations/uk'
              },
              {
                country: 'United States',
                description: 'Diverse programs, research opportunities, and the world\'s largest international student community.',
                image: 'https://images.pexels.com/photos/1125212/pexels-photo-1125212.jpeg?auto=compress&cs=tinysrgb&w=800',
                universities: '200+ Universities',
                duration: '2-4 Years',
                path: '/destinations/usa'
              },
              {
                country: 'Canada',
                description: 'High-quality education, immigration pathways, and affordable living costs.',
                image: 'https://images.pexels.com/photos/1537454/pexels-photo-1537454.jpeg?auto=compress&cs=tinysrgb&w=800',
                universities: '100+ Universities',
                duration: '1-4 Years',
                path: '/destinations/canada'
              },
              {
                country: 'Australia',
                description: 'Excellent weather, diverse culture, and strong job market for international students.',
                image: 'https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg?auto=compress&cs=tinysrgb&w=800',
                universities: '80+ Universities',
                duration: '1-3 Years',
                path: '/destinations/australia'
              },
              {
                country: 'Japan',
                description: 'Advanced technology, rich culture, and growing English-taught programs.',
                image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg?auto=compress&cs=tinysrgb&w=800',
                universities: '50+ Universities',
                duration: '2-4 Years',
                path: '/destinations/japan'
              },
              {
                country: 'Malaysia',
                description: 'Affordable education, multicultural environment, and strategic location in Asia.',
                image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800',
                universities: '40+ Universities',
                duration: '1-3 Years',
                path: '/destinations/malaysia'
              }
            ].map((destination, index) => (
              <Link key={index} to={destination.path} className="group">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={destination.image} 
                      alt={destination.country}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">{destination.country}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4 leading-relaxed">{destination.description}</p>
                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                      <span>{destination.universities}</span>
                      <span>{destination.duration}</span>
                    </div>
                    <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-800">
                      Learn More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our successful students who achieved their dreams with our guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Rahul Ahmed',
                university: 'University of Oxford, UK',
                course: 'MSc Computer Science',
                rating: 5,
                testimonial: 'StudyAbroad BD made my dream of studying at Oxford a reality. Their guidance was invaluable throughout the entire process.'
              },
              {
                name: 'Fatima Khan',
                university: 'University of Toronto, Canada',
                course: 'MBA',
                rating: 5,
                testimonial: 'The visa support was exceptional. I got my study permit approved on the first try thanks to their expert assistance.'
              },
              {
                name: 'Anik Rahman',
                university: 'University of Melbourne, Australia',
                course: 'MS Engineering',
                rating: 5,
                testimonial: 'From university selection to post-arrival support, they were with me every step of the way. Highly recommended!'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.testimonial}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-blue-600 font-medium">{testimonial.course}</p>
                  <p className="text-gray-500 text-sm">{testimonial.university}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Upcoming Events & Roadshows</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Join our educational events and meet representatives from top universities worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'UK University Fair 2025',
                date: 'March 15, 2025',
                location: 'Dhaka Regency Hotel',
                description: 'Meet representatives from 50+ UK universities and explore admission opportunities.'
              },
              {
                title: 'Canada Study Seminar',
                date: 'March 22, 2025',
                location: 'Pan Pacific Sonargaon',
                description: 'Learn about Canadian education system, immigration pathways, and scholarship opportunities.'
              },
              {
                title: 'Australia Education Expo',
                date: 'April 5, 2025',
                location: 'InterContinental Dhaka',
                description: 'Discover study options in Australia and meet admission officers from leading universities.'
              }
            ].map((event, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="h-5 w-5 text-yellow-300" />
                  <span className="text-yellow-300 font-semibold">{event.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                <div className="flex items-center space-x-2 mb-3">
                  <MapPin className="h-4 w-4 text-blue-200" />
                  <span className="text-blue-100">{event.location}</span>
                </div>
                <p className="text-blue-100 mb-4">{event.description}</p>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                  Register Free
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of successful students who trusted us with their study abroad dreams. 
            Book your free consultation today and take the first step towards your bright future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/apply"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              Get Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/calculators"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Calculate Study Costs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;