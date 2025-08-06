import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, DollarSign, Users, Award } from 'lucide-react';

const DestinationsPage = () => {
  const destinations = [
    {
      country: 'United Kingdom',
      path: 'uk',
      image: 'https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Home to world-renowned universities like Oxford, Cambridge, and Imperial College London. The UK offers shorter course duration and excellent post-study work opportunities.',
      highlights: [
        'Shorter course duration (1-2 years for Masters)',
        'Post-Study Work Visa for 2-3 years',
        'Rich academic heritage and research opportunities',
        'Global recognition and networking'
      ],
      stats: {
        universities: '150+',
        duration: '1-3 Years',
        cost: '£15,000-35,000/year',
        students: '500,000+ Intl Students'
      }
    },
    {
      country: 'United States',
      path: 'usa',
      image: 'https://images.pexels.com/photos/1125212/pexels-photo-1125212.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'The world\'s largest destination for international students, offering diverse programs, cutting-edge research, and excellent career opportunities.',
      highlights: [
        'World\'s top-ranked universities',
        'Diverse academic programs and research',
        'Optional Practical Training (OPT) opportunities',
        'Strong industry connections and internships'
      ],
      stats: {
        universities: '200+',
        duration: '2-4 Years',
        cost: '$25,000-60,000/year',
        students: '1M+ Intl Students'
      }
    },
    {
      country: 'Canada',
      path: 'canada',
      image: 'https://images.pexels.com/photos/1537454/pexels-photo-1537454.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Known for high-quality education, multiculturalism, and clear pathways to permanent residency. Canada offers excellent value for money.',
      highlights: [
        'Clear pathway to permanent residency',
        'Affordable tuition and living costs',
        'Safe and welcoming environment',
        'Post-Graduation Work Permit (PGWP)'
      ],
      stats: {
        universities: '100+',
        duration: '1-4 Years',
        cost: 'CAD 15,000-35,000/year',
        students: '800,000+ Intl Students'
      }
    },
    {
      country: 'Australia',
      path: 'australia',
      image: 'https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Offers world-class education in a beautiful country with excellent weather, diverse culture, and strong job market for international students.',
      highlights: [
        'High quality of life and excellent weather',
        'Strong job market and work opportunities',
        'Multicultural and welcoming society',
        'Temporary Graduate Visa (subclass 485)'
      ],
      stats: {
        universities: '80+',
        duration: '1-3 Years',
        cost: 'AUD 20,000-45,000/year',
        students: '600,000+ Intl Students'
      }
    },
    {
      country: 'Japan',
      path: 'japan',
      image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'A hub for technology and innovation with rich cultural heritage. Growing number of English-taught programs and excellent scholarship opportunities.',
      highlights: [
        'Advanced technology and research facilities',
        'Rich cultural experience and heritage',
        'Growing English-taught programs',
        'Excellent scholarship opportunities (MEXT)'
      ],
      stats: {
        universities: '50+',
        duration: '2-4 Years',
        cost: '¥500,000-1,500,000/year',
        students: '300,000+ Intl Students'
      }
    },
    {
      country: 'Malaysia',
      path: 'malaysia',
      image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'An affordable study destination in Asia with multicultural environment, English-taught programs, and strategic location for Asian business.',
      highlights: [
        'Very affordable tuition and living costs',
        'English as medium of instruction',
        'Multicultural environment',
        'Gateway to Asian business markets'
      ],
      stats: {
        universities: '40+',
        duration: '1-3 Years',
        cost: 'RM 15,000-40,000/year',
        students: '200,000+ Intl Students'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Study Destinations</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Explore world-class education opportunities across the globe. 
              Find the perfect destination that matches your academic goals and career aspirations.
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {destinations.map((destination, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.country}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h2 className="absolute bottom-6 left-6 text-3xl font-bold text-white">{destination.country}</h2>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-gray-600 mb-6 leading-relaxed">{destination.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-blue-500" />
                      <div>
                        <div className="font-semibold text-gray-900">{destination.stats.universities}</div>
                        <div className="text-sm text-gray-500">Universities</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-teal-500" />
                      <div>
                        <div className="font-semibold text-gray-900">{destination.stats.duration}</div>
                        <div className="text-sm text-gray-500">Duration</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-orange-500" />
                      <div>
                        <div className="font-semibold text-gray-900">{destination.stats.cost}</div>
                        <div className="text-sm text-gray-500">Annual Cost</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-purple-500" />
                      <div>
                        <div className="font-semibold text-gray-900">{destination.stats.students}</div>
                        <div className="text-sm text-gray-500">Int'l Students</div>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Key Highlights:</h3>
                    <ul className="space-y-2">
                      {destination.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <ArrowRight className="h-4 w-4 text-blue-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-600 text-sm">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <Link
                    to={`/destinations/${destination.path}`}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Explore {destination.country}</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Quick Comparison</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compare key factors across popular study destinations to make an informed decision.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Country</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Annual Cost</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Duration</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Work Rights</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Post-Study</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">United Kingdom</td>
                    <td className="px-6 py-4 text-gray-600">£15,000-35,000</td>
                    <td className="px-6 py-4 text-gray-600">1-3 Years</td>
                    <td className="px-6 py-4 text-gray-600">20 hrs/week</td>
                    <td className="px-6 py-4 text-gray-600">2-3 years PSW</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">United States</td>
                    <td className="px-6 py-4 text-gray-600">$25,000-60,000</td>
                    <td className="px-6 py-4 text-gray-600">2-4 Years</td>
                    <td className="px-6 py-4 text-gray-600">On-campus only</td>
                    <td className="px-6 py-4 text-gray-600">1-3 years OPT</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Canada</td>
                    <td className="px-6 py-4 text-gray-600">CAD 15,000-35,000</td>
                    <td className="px-6 py-4 text-gray-600">1-4 Years</td>
                    <td className="px-6 py-4 text-gray-600">20 hrs/week</td>
                    <td className="px-6 py-4 text-gray-600">Up to 3 years PGWP</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Australia</td>
                    <td className="px-6 py-4 text-gray-600">AUD 20,000-45,000</td>
                    <td className="px-6 py-4 text-gray-600">1-3 Years</td>
                    <td className="px-6 py-4 text-gray-600">20 hrs/week</td>
                    <td className="px-6 py-4 text-gray-600">2-4 years TGV</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Japan</td>
                    <td className="px-6 py-4 text-gray-600">¥500K-1.5M</td>
                    <td className="px-6 py-4 text-gray-600">2-4 Years</td>
                    <td className="px-6 py-4 text-gray-600">28 hrs/week</td>
                    <td className="px-6 py-4 text-gray-600">Job search visa</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Malaysia</td>
                    <td className="px-6 py-4 text-gray-600">RM 15,000-40,000</td>
                    <td className="px-6 py-4 text-gray-600">1-3 Years</td>
                    <td className="px-6 py-4 text-gray-600">20 hrs/week</td>
                    <td className="px-6 py-4 text-gray-600">Work permit available</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our expert counselors can help you select the best destination based on your profile, 
            goals, and budget. Book a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Book Free Consultation
            </button>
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

export default DestinationsPage;