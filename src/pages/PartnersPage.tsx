import React from 'react';
import { Award, MapPin, Users, BookOpen, ExternalLink, CheckCircle } from 'lucide-react';

const PartnersPage = () => {
  const partnersByCountry = {
    'United Kingdom': {
      flag: '🇬🇧',
      universities: [
        { name: 'University of Oxford', ranking: '#1', type: 'Public', established: '1096', specialties: ['Medicine', 'Law', 'Philosophy'] },
        { name: 'University of Cambridge', ranking: '#2', type: 'Public', established: '1209', specialties: ['Engineering', 'Computer Science', 'Natural Sciences'] },
        { name: 'Imperial College London', ranking: '#3', type: 'Public', established: '1907', specialties: ['Engineering', 'Medicine', 'Business'] },
        { name: 'London School of Economics', ranking: '#4', type: 'Public', established: '1895', specialties: ['Economics', 'Politics', 'Social Sciences'] },
        { name: 'University College London', ranking: '#5', type: 'Public', established: '1826', specialties: ['Medicine', 'Engineering', 'Architecture'] },
        { name: 'King\'s College London', ranking: '#6', type: 'Public', established: '1829', specialties: ['Medicine', 'Law', 'Arts'] }
      ]
    },
    'United States': {
      flag: '🇺🇸',
      universities: [
        { name: 'Harvard University', ranking: '#1', type: 'Private', established: '1636', specialties: ['Business', 'Law', 'Medicine'] },
        { name: 'MIT', ranking: '#2', type: 'Private', established: '1861', specialties: ['Engineering', 'Computer Science', 'Technology'] },
        { name: 'Stanford University', ranking: '#3', type: 'Private', established: '1885', specialties: ['Computer Science', 'Business', 'Engineering'] },
        { name: 'Yale University', ranking: '#4', type: 'Private', established: '1701', specialties: ['Law', 'Medicine', 'Arts'] },
        { name: 'Princeton University', ranking: '#5', type: 'Private', established: '1746', specialties: ['Economics', 'Engineering', 'Public Policy'] },
        { name: 'University of Chicago', ranking: '#6', type: 'Private', established: '1890', specialties: ['Economics', 'Business', 'Law'] }
      ]
    },
    'Canada': {
      flag: '🇨🇦',
      universities: [
        { name: 'University of Toronto', ranking: '#1', type: 'Public', established: '1827', specialties: ['Medicine', 'Engineering', 'Business'] },
        { name: 'McGill University', ranking: '#2', type: 'Public', established: '1821', specialties: ['Medicine', 'Law', 'Arts'] },
        { name: 'University of British Columbia', ranking: '#3', type: 'Public', established: '1908', specialties: ['Engineering', 'Business', 'Medicine'] },
        { name: 'University of Alberta', ranking: '#4', type: 'Public', established: '1908', specialties: ['Engineering', 'Medicine', 'Business'] },
        { name: 'McMaster University', ranking: '#5', type: 'Public', established: '1887', specialties: ['Engineering', 'Health Sciences', 'Business'] },
        { name: 'University of Waterloo', ranking: '#6', type: 'Public', established: '1957', specialties: ['Engineering', 'Computer Science', 'Mathematics'] }
      ]
    },
    'Australia': {
      flag: '🇦🇺',
      universities: [
        { name: 'University of Melbourne', ranking: '#1', type: 'Public', established: '1853', specialties: ['Medicine', 'Engineering', 'Business'] },
        { name: 'Australian National University', ranking: '#2', type: 'Public', established: '1946', specialties: ['Politics', 'International Relations', 'Economics'] },
        { name: 'University of Sydney', ranking: '#3', type: 'Public', established: '1850', specialties: ['Medicine', 'Engineering', 'Arts'] },
        { name: 'University of Queensland', ranking: '#4', type: 'Public', established: '1909', specialties: ['Medicine', 'Engineering', 'Agriculture'] },
        { name: 'Monash University', ranking: '#5', type: 'Public', established: '1958', specialties: ['Medicine', 'Engineering', 'Business'] },
        { name: 'University of New South Wales', ranking: '#6', type: 'Public', established: '1949', specialties: ['Engineering', 'Business', 'Medicine'] }
      ]
    },
    'Japan': {
      flag: '🇯🇵',
      universities: [
        { name: 'University of Tokyo', ranking: '#1', type: 'Public', established: '1877', specialties: ['Engineering', 'Medicine', 'Sciences'] },
        { name: 'Kyoto University', ranking: '#2', type: 'Public', established: '1897', specialties: ['Sciences', 'Medicine', 'Engineering'] },
        { name: 'Tokyo Institute of Technology', ranking: '#3', type: 'Public', established: '1881', specialties: ['Engineering', 'Sciences', 'Technology'] },
        { name: 'Osaka University', ranking: '#4', type: 'Public', established: '1931', specialties: ['Medicine', 'Engineering', 'Sciences'] },
        { name: 'Tohoku University', ranking: '#5', type: 'Public', established: '1907', specialties: ['Engineering', 'Sciences', 'Medicine'] },
        { name: 'Nagoya University', ranking: '#6', type: 'Public', established: '1939', specialties: ['Engineering', 'Sciences', 'Medicine'] }
      ]
    },
    'Malaysia': {
      flag: '🇲🇾',
      universities: [
        { name: 'University of Malaya', ranking: '#1', type: 'Public', established: '1962', specialties: ['Engineering', 'Medicine', 'Arts'] },
        { name: 'Universiti Putra Malaysia', ranking: '#2', type: 'Public', established: '1971', specialties: ['Agriculture', 'Engineering', 'Medicine'] },
        { name: 'Taylor\'s University', ranking: 'Top Private', type: 'Private', established: '1969', specialties: ['Business', 'Engineering', 'Medicine'] },
        { name: 'Monash University Malaysia', ranking: 'Branch Campus', type: 'Private', established: '1998', specialties: ['Engineering', 'IT', 'Business'] },
        { name: 'University of Nottingham Malaysia', ranking: 'Branch Campus', type: 'Private', established: '2000', specialties: ['Engineering', 'Business', 'Arts'] },
        { name: 'Curtin University Malaysia', ranking: 'Branch Campus', type: 'Private', established: '1999', specialties: ['Engineering', 'Business', 'IT'] }
      ]
    }
  };

  const partnershipBenefits = [
    {
      icon: Award,
      title: 'Direct Admission',
      description: 'Streamlined admission process with our partner universities',
      color: 'bg-blue-500'
    },
    {
      icon: CheckCircle,
      title: 'Scholarship Access',
      description: 'Exclusive scholarship opportunities for our students',
      color: 'bg-green-500'
    },
    {
      icon: Users,
      title: 'Priority Support',
      description: 'Dedicated support from university representatives',
      color: 'bg-purple-500'
    },
    {
      icon: BookOpen,
      title: 'Course Guidance',
      description: 'Expert advice on course selection and requirements',
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Our University Partners</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              We have established partnerships with over 200 world-class universities across 6 countries, 
              ensuring you have access to the best educational opportunities globally.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">200+</div>
                <div className="text-blue-100">Partner Universities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">6</div>
                <div className="text-blue-100">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">50+</div>
                <div className="text-blue-100">Fields of Study</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">15+</div>
                <div className="text-blue-100">Years Partnership</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Partnership Benefits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our strong partnerships with leading universities worldwide provide you with exclusive advantages and opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipBenefits.map((benefit, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-xl shadow-lg">
                <div className={`${benefit.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6`}>
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universities by Country */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Partner Universities by Country</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our extensive network of partner universities across major study destinations.
            </p>
          </div>

          <div className="space-y-16">
            {Object.entries(partnersByCountry).map(([country, data]) => (
              <div key={country} className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-8">
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl">{data.flag}</span>
                    <div>
                      <h3 className="text-3xl font-bold">{country}</h3>
                      <p className="text-blue-100">{data.universities.length} Partner Universities</p>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.universities.map((university, index) => (
                      <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="text-lg font-bold text-gray-900 leading-tight">{university.name}</h4>
                          <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ml-2">
                            {university.ranking}
                          </span>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="h-4 w-4" />
                            <span>{university.type} • Est. {university.established}</span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Popular Programs:</h5>
                          <div className="flex flex-wrap gap-1">
                            {university.specialties.map((specialty, idx) => (
                              <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                          <span>Learn More</span>
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Our Partnerships Work</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our direct partnerships with universities ensure you get the best possible support throughout your application journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'University Selection',
                description: 'We help you choose the right partner university based on your profile and goals.',
                icon: BookOpen
              },
              {
                step: '02',
                title: 'Application Support',
                description: 'Direct submission to partner universities with streamlined processes.',
                icon: Users
              },
              {
                step: '03',
                title: 'Fast-Track Review',
                description: 'Priority review of your application by university admissions teams.',
                icon: CheckCircle
              },
              {
                step: '04',
                title: 'Admission Decision',
                description: 'Receive admission decisions faster with our direct university connections.',
                icon: Award
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                    {step.step}
                  </div>
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center absolute -bottom-2 -right-2">
                    <step.icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our partnerships have helped students achieve their dreams at top universities worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Rahman',
                university: 'University of Oxford',
                program: 'MSc Computer Science',
                country: 'UK',
                image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
                quote: 'The direct admission process through StudyAbroad BD made my Oxford dream come true!'
              },
              {
                name: 'Ahmed Hassan',
                university: 'University of Toronto',
                program: 'MBA',
                country: 'Canada',
                image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
                quote: 'Got admission with scholarship through their partnership program. Highly recommended!'
              },
              {
                name: 'Fatima Ali',
                university: 'University of Melbourne',
                program: 'Master of Engineering',
                country: 'Australia',
                image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300',
                quote: 'The partnership made the application process so smooth and stress-free.'
              }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <img 
                    src={story.image} 
                    alt={story.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{story.name}</h4>
                    <p className="text-blue-600 font-medium">{story.program}</p>
                    <p className="text-gray-500 text-sm">{story.university}, {story.country}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{story.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Apply to Our Partner Universities?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Take advantage of our exclusive partnerships and streamlined admission processes. 
            Start your journey with our expert guidance today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Book Free Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Download University Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnersPage;