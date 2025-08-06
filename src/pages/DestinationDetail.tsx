import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, DollarSign, Users, Award, CheckCircle, MapPin, Calendar, Plane } from 'lucide-react';

const DestinationDetail = () => {
  const { country } = useParams();

  const destinationData = {
    uk: {
      name: 'United Kingdom',
      flag: '🇬🇧',
      image: 'https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'The United Kingdom is home to some of the world\'s most prestigious universities and offers an exceptional educational experience with rich history, cultural diversity, and excellent career opportunities.',
      
      quickFacts: {
        capital: 'London',
        language: 'English',
        currency: 'British Pound (GBP)',
        timeZone: 'GMT (UTC+0)',
        climate: 'Temperate maritime',
        academicYear: 'September - June'
      },

      education: {
        overview: 'The UK education system is renowned worldwide for its academic excellence, research opportunities, and shorter course duration. With a long tradition of higher education, UK universities offer internationally recognized qualifications.',
        advantages: [
          'Shorter course duration (1-2 years for Masters)',
          'World-renowned universities (Oxford, Cambridge, Imperial)',
          'Strong research culture and innovation',
          'Post-Study Work Visa (2-3 years)',
          'English as the medium of instruction',
          'Rich cultural and historical experience'
        ]
      },

      costs: {
        tuition: {
          undergraduate: '£15,000 - £30,000 per year',
          postgraduate: '£16,000 - £35,000 per year',
          mba: '£25,000 - £60,000 per year'
        },
        living: {
          accommodation: '£400 - £800 per month',
          food: '£200 - £400 per month',
          transport: '£100 - £150 per month',
          personal: '£100 - £200 per month',
          total: '£800 - £1,550 per month'
        }
      },

      topUniversities: [
        { name: 'University of Oxford', ranking: '#1 UK', specialties: ['Medicine', 'Law', 'PPE'] },
        { name: 'University of Cambridge', ranking: '#2 UK', specialties: ['Engineering', 'Computer Science', 'Natural Sciences'] },
        { name: 'Imperial College London', ranking: '#3 UK', specialties: ['Engineering', 'Medicine', 'Business'] },
        { name: 'LSE', ranking: '#4 UK', specialties: ['Economics', 'Politics', 'Social Sciences'] },
        { name: 'University College London', ranking: '#5 UK', specialties: ['Medicine', 'Engineering', 'Architecture'] },
        { name: 'University of Edinburgh', ranking: '#6 UK', specialties: ['Medicine', 'Veterinary', 'Arts'] }
      ],

      visaInfo: {
        type: 'Student Visa (Tier 4)',
        processingTime: '3-6 weeks',
        validity: 'Course duration + 4 months',
        workRights: 'Up to 20 hours per week during studies',
        postStudyWork: '2-3 years Post-Study Work Visa'
      },

      scholarships: [
        { name: 'Chevening Scholarships', amount: 'Full tuition + living costs', eligibility: 'Outstanding academic performance' },
        { name: 'Commonwealth Scholarships', amount: 'Full funding', eligibility: 'Commonwealth country citizens' },
        { name: 'University-specific scholarships', amount: '£5,000 - £15,000', eligibility: 'Merit-based' },
        { name: 'British Council Scholarships', amount: 'Varies', eligibility: 'Subject-specific' }
      ]
    },
    usa: {
      name: 'United States',
      flag: '🇺🇸',
      image: 'https://images.pexels.com/photos/1125212/pexels-photo-1125212.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'The United States offers the world\'s most diverse higher education system with cutting-edge research facilities, innovative programs, and excellent career opportunities in the global marketplace.',
      
      quickFacts: {
        capital: 'Washington, D.C.',
        language: 'English',
        currency: 'US Dollar (USD)',
        timeZone: 'Multiple (EST to PST)',
        climate: 'Varies by region',
        academicYear: 'August/September - May/June'
      },

      education: {
        overview: 'The US education system is known for its flexibility, research opportunities, and diverse academic programs. With over 4,000 colleges and universities, students have countless options to pursue their academic goals.',
        advantages: [
          'World\'s top-ranked universities (Harvard, MIT, Stanford)',
          'Flexible curriculum and interdisciplinary studies',
          'Extensive research opportunities',
          'Optional Practical Training (OPT) - 1-3 years',
          'Strong industry connections and internships',
          'Diverse student community and networking'
        ]
      },

      costs: {
        tuition: {
          undergraduate: '$25,000 - $55,000 per year',
          postgraduate: '$30,000 - $65,000 per year',
          mba: '$60,000 - $200,000 total program'
        },
        living: {
          accommodation: '$800 - $2,000 per month',
          food: '$300 - $600 per month',
          transport: '$100 - $300 per month',
          personal: '$200 - $500 per month',
          total: '$1,400 - $3,400 per month'
        }
      },

      topUniversities: [
        { name: 'Harvard University', ranking: '#1 World', specialties: ['Business', 'Law', 'Medicine'] },
        { name: 'MIT', ranking: '#2 World', specialties: ['Engineering', 'Computer Science', 'Technology'] },
        { name: 'Stanford University', ranking: '#3 World', specialties: ['Computer Science', 'Business', 'Engineering'] },
        { name: 'Yale University', ranking: '#4 World', specialties: ['Law', 'Medicine', 'Arts'] },
        { name: 'Princeton University', ranking: '#5 World', specialties: ['Economics', 'Engineering', 'Public Policy'] },
        { name: 'University of Chicago', ranking: '#6 World', specialties: ['Economics', 'Business', 'Law'] }
      ],

      visaInfo: {
        type: 'F-1 Student Visa',
        processingTime: '2-4 weeks',
        validity: 'Course duration',
        workRights: 'On-campus work allowed, limited off-campus',
        postStudyWork: '1-3 years OPT (STEM gets 3 years)'
      },

      scholarships: [
        { name: 'Fulbright Scholarships', amount: 'Full funding', eligibility: 'Academic excellence' },
        { name: 'University Merit Scholarships', amount: '$10,000 - $50,000', eligibility: 'Academic performance' },
        { name: 'Athletic Scholarships', amount: 'Varies', eligibility: 'Sports excellence' },
        { name: 'Need-based Aid', amount: 'Varies', eligibility: 'Financial need' }
      ]
    },
    canada: {
      name: 'Canada',
      flag: '🇨🇦',
      image: 'https://images.pexels.com/photos/1537454/pexels-photo-1537454.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Canada offers high-quality education in a safe, multicultural environment with clear pathways to permanent residency. Known for its welcoming attitude towards international students.',
      
      quickFacts: {
        capital: 'Ottawa',
        language: 'English & French',
        currency: 'Canadian Dollar (CAD)',
        timeZone: 'Multiple (NST to PST)',
        climate: 'Continental',
        academicYear: 'September - April'
      },

      education: {
        overview: 'Canada\'s education system emphasizes practical learning and research. With globally recognized qualifications and affordable costs, Canada is increasingly popular among international students.',
        advantages: [
          'High-quality, affordable education',
          'Clear pathway to permanent residency',
          'Safe and welcoming environment',
          'Post-Graduation Work Permit (up to 3 years)',
          'Multicultural society',
          'Strong job market and economy'
        ]
      },

      costs: {
        tuition: {
          undergraduate: 'CAD 15,000 - 30,000 per year',
          postgraduate: 'CAD 18,000 - 35,000 per year',
          mba: 'CAD 30,000 - 80,000 total program'
        },
        living: {
          accommodation: 'CAD 400 - 800 per month',
          food: 'CAD 250 - 400 per month',
          transport: 'CAD 80 - 150 per month',
          personal: 'CAD 150 - 300 per month',
          total: 'CAD 880 - 1,650 per month'
        }
      },

      topUniversities: [
        { name: 'University of Toronto', ranking: '#1 Canada', specialties: ['Medicine', 'Engineering', 'Business'] },
        { name: 'McGill University', ranking: '#2 Canada', specialties: ['Medicine', 'Law', 'Arts'] },
        { name: 'University of British Columbia', ranking: '#3 Canada', specialties: ['Engineering', 'Business', 'Medicine'] },
        { name: 'University of Alberta', ranking: '#4 Canada', specialties: ['Engineering', 'Medicine', 'Business'] },
        { name: 'McMaster University', ranking: '#5 Canada', specialties: ['Engineering', 'Health Sciences', 'Business'] },
        { name: 'University of Waterloo', ranking: '#6 Canada', specialties: ['Engineering', 'Computer Science', 'Mathematics'] }
      ],

      visaInfo: {
        type: 'Study Permit',
        processingTime: '4-12 weeks',
        validity: 'Course duration + 90 days',
        workRights: 'Up to 20 hours per week during studies',
        postStudyWork: 'PGWP - up to 3 years'
      },

      scholarships: [
        { name: 'Vanier Canada Graduate Scholarships', amount: 'CAD 50,000 per year', eligibility: 'PhD students' },
        { name: 'Ontario Graduate Scholarship', amount: 'CAD 15,000', eligibility: 'Graduate students in Ontario' },
        { name: 'University-specific scholarships', amount: 'CAD 5,000 - 25,000', eligibility: 'Merit-based' },
        { name: 'Provincial scholarships', amount: 'Varies', eligibility: 'Province-specific' }
      ]
    },
    australia: {
      name: 'Australia',
      flag: '🇦🇺',
      image: 'https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Australia offers world-class education in a beautiful country with excellent weather, diverse culture, and strong job market for international students.',
      
      quickFacts: {
        capital: 'Canberra',
        language: 'English',
        currency: 'Australian Dollar (AUD)',
        timeZone: 'AEST/AEDT',
        climate: 'Varies (temperate to tropical)',
        academicYear: 'February - November'
      },

      education: {
        overview: 'Australia\'s education system focuses on practical skills and research. With eight universities in the global top 100, Australia offers excellent education quality and student experience.',
        advantages: [
          'High quality of life and excellent weather',
          'World-class universities (Group of Eight)',
          'Strong job market and internship opportunities',
          'Multicultural and welcoming society',
          'Temporary Graduate Visa (2-4 years)',
          'Beautiful natural environment'
        ]
      },

      costs: {
        tuition: {
          undergraduate: 'AUD 20,000 - 40,000 per year',
          postgraduate: 'AUD 22,000 - 45,000 per year',
          mba: 'AUD 50,000 - 120,000 total program'
        },
        living: {
          accommodation: 'AUD 500 - 1,000 per month',
          food: 'AUD 300 - 500 per month',
          transport: 'AUD 100 - 200 per month',
          personal: 'AUD 200 - 400 per month',
          total: 'AUD 1,100 - 2,100 per month'
        }
      },

      topUniversities: [
        { name: 'University of Melbourne', ranking: '#1 Australia', specialties: ['Medicine', 'Engineering', 'Business'] },
        { name: 'Australian National University', ranking: '#2 Australia', specialties: ['Politics', 'International Relations', 'Economics'] },
        { name: 'University of Sydney', ranking: '#3 Australia', specialties: ['Medicine', 'Engineering', 'Arts'] },
        { name: 'University of Queensland', ranking: '#4 Australia', specialties: ['Medicine', 'Engineering', 'Agriculture'] },
        { name: 'Monash University', ranking: '#5 Australia', specialties: ['Medicine', 'Engineering', 'Business'] },
        { name: 'University of New South Wales', ranking: '#6 Australia', specialties: ['Engineering', 'Business', 'Medicine'] }
      ],

      visaInfo: {
        type: 'Student Visa (Subclass 500)',
        processingTime: '4-8 weeks',
        validity: 'Course duration + 1-4 months',
        workRights: 'Up to 20 hours per week during studies',
        postStudyWork: 'Temporary Graduate Visa (2-4 years)'
      },

      scholarships: [
        { name: 'Australia Awards', amount: 'Full funding', eligibility: 'Developing country citizens' },
        { name: 'Destination Australia Scholarships', amount: 'AUD 15,000', eligibility: 'Regional study' },
        { name: 'University-specific scholarships', amount: 'AUD 5,000 - 30,000', eligibility: 'Merit-based' },
        { name: 'Research Training Program', amount: 'Full funding for PhD', eligibility: 'Research students' }
      ]
    },
    japan: {
      name: 'Japan',
      flag: '🇯🇵',
      image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Japan offers a unique blend of ancient traditions and cutting-edge technology, providing world-class education and research opportunities in a culturally rich environment.',
      
      quickFacts: {
        capital: 'Tokyo',
        language: 'Japanese (English programs available)',
        currency: 'Japanese Yen (JPY)',
        timeZone: 'JST (UTC+9)',
        climate: 'Temperate',
        academicYear: 'April - March'
      },

      education: {
        overview: 'Japan\'s education system emphasizes discipline, research excellence, and innovation. With increasing English-taught programs and excellent scholarship opportunities, Japan is becoming more accessible to international students.',
        advantages: [
          'Advanced technology and research facilities',
          'Rich cultural experience and heritage',
          'Growing number of English-taught programs',
          'Excellent scholarship opportunities (MEXT)',
          'Strong industry connections',
          'Safe and organized society'
        ]
      },

      costs: {
        tuition: {
          undergraduate: '¥500,000 - 1,000,000 per year',
          postgraduate: '¥600,000 - 1,500,000 per year',
          mba: '¥1,500,000 - 3,000,000 total program'
        },
        living: {
          accommodation: '¥50,000 - 100,000 per month',
          food: '¥30,000 - 50,000 per month',
          transport: '¥10,000 - 15,000 per month',
          personal: '¥20,000 - 40,000 per month',
          total: '¥110,000 - 205,000 per month'
        }
      },

      topUniversities: [
        { name: 'University of Tokyo', ranking: '#1 Japan', specialties: ['Engineering', 'Medicine', 'Sciences'] },
        { name: 'Kyoto University', ranking: '#2 Japan', specialties: ['Sciences', 'Medicine', 'Engineering'] },
        { name: 'Tokyo Institute of Technology', ranking: '#3 Japan', specialties: ['Engineering', 'Sciences', 'Technology'] },
        { name: 'Osaka University', ranking: '#4 Japan', specialties: ['Medicine', 'Engineering', 'Sciences'] },
        { name: 'Tohoku University', ranking: '#5 Japan', specialties: ['Engineering', 'Sciences', 'Medicine'] },
        { name: 'Nagoya University', ranking: '#6 Japan', specialties: ['Engineering', 'Sciences', 'Medicine'] }
      ],

      visaInfo: {
        type: 'Student Visa',
        processingTime: '1-3 months',
        validity: 'Course duration',
        workRights: 'Up to 28 hours per week with permission',
        postStudyWork: 'Job search visa available'
      },

      scholarships: [
        { name: 'MEXT Scholarships', amount: '¥117,000 - 145,000 per month', eligibility: 'Academic excellence' },
        { name: 'JASSO Scholarships', amount: '¥48,000 - 80,000 per month', eligibility: 'Merit and need-based' },
        { name: 'University-specific scholarships', amount: 'Varies', eligibility: 'Merit-based' },
        { name: 'Private foundation scholarships', amount: 'Varies', eligibility: 'Subject-specific' }
      ]
    },
    malaysia: {
      name: 'Malaysia',
      flag: '🇲🇾',
      image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Malaysia offers affordable, quality education in a multicultural environment with English as the medium of instruction, making it an ideal gateway to Asian markets.',
      
      quickFacts: {
        capital: 'Kuala Lumpur',
        language: 'Bahasa Malaysia, English',
        currency: 'Malaysian Ringgit (MYR)',
        timeZone: 'MST (UTC+8)',
        climate: 'Tropical',
        academicYear: 'Various intakes'
      },

      education: {
        overview: 'Malaysia\'s education system combines international standards with affordability. Many universities offer programs in partnership with UK, US, and Australian institutions.',
        advantages: [
          'Very affordable tuition and living costs',
          'English as medium of instruction',
          'Multicultural environment',
          'Gateway to Asian business markets',
          'Twinning programs with international universities',
          'Tropical climate and friendly people'
        ]
      },

      costs: {
        tuition: {
          undergraduate: 'RM 15,000 - 35,000 per year',
          postgraduate: 'RM 20,000 - 40,000 per year',
          mba: 'RM 30,000 - 80,000 total program'
        },
        living: {
          accommodation: 'RM 400 - 800 per month',
          food: 'RM 300 - 500 per month',
          transport: 'RM 100 - 200 per month',
          personal: 'RM 200 - 400 per month',
          total: 'RM 1,000 - 1,900 per month'
        }
      },

      topUniversities: [
        { name: 'University of Malaya', ranking: '#1 Malaysia', specialties: ['Engineering', 'Medicine', 'Arts'] },
        { name: 'Universiti Putra Malaysia', ranking: '#2 Malaysia', specialties: ['Agriculture', 'Engineering', 'Medicine'] },
        { name: 'Universiti Kebangsaan Malaysia', ranking: '#3 Malaysia', specialties: ['Medicine', 'Engineering', 'Sciences'] },
        { name: 'Universiti Sains Malaysia', ranking: '#4 Malaysia', specialties: ['Medicine', 'Engineering', 'Sciences'] },
        { name: 'Taylor\'s University', ranking: 'Top Private', specialties: ['Business', 'Engineering', 'Medicine'] },
        { name: 'Monash University Malaysia', ranking: 'International Branch', specialties: ['Engineering', 'IT', 'Business'] }
      ],

      visaInfo: {
        type: 'Student Pass',
        processingTime: '2-4 weeks',
        validity: 'Course duration',
        workRights: 'Part-time work allowed with restrictions',
        postStudyWork: 'Work permit available for graduates'
      },

      scholarships: [
        { name: 'Malaysian International Scholarship', amount: 'Varies', eligibility: 'Postgraduate students' },
        { name: 'University-specific scholarships', amount: 'RM 2,000 - 10,000', eligibility: 'Merit-based' },
        { name: 'ASEAN scholarships', amount: 'Partial funding', eligibility: 'ASEAN nationals' },
        { name: 'Private scholarships', amount: 'Varies', eligibility: 'Various criteria' }
      ]
    }
  };

  const data = destinationData[country as keyof typeof destinationData];

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Destination Not Found</h1>
          <Link to="/destinations" className="text-blue-600 hover:text-blue-800">
            ← Back to Destinations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={data.image} 
            alt={data.name}
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Link to="/destinations" className="inline-flex items-center text-white hover:text-blue-300 mb-8">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Destinations
          </Link>
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-6xl">{data.flag}</span>
            <h1 className="text-5xl font-bold">{data.name}</h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl leading-relaxed">{data.description}</p>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {Object.entries(data.quickFacts).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="font-semibold text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                <div className="text-gray-600 text-sm mt-1">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education System */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Education System</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">{data.education.overview}</p>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Advantages</h3>
              <ul className="space-y-3">
                {data.education.advantages.map((advantage, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Study Costs</h3>
              
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Tuition Fees (Annual)</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Undergraduate:</span>
                    <span className="font-medium">{data.costs.tuition.undergraduate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Postgraduate:</span>
                    <span className="font-medium">{data.costs.tuition.postgraduate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">MBA:</span>
                    <span className="font-medium">{data.costs.tuition.mba}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Living Expenses (Monthly)</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Accommodation:</span>
                    <span className="font-medium">{data.costs.living.accommodation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Food:</span>
                    <span className="font-medium">{data.costs.living.food}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transport:</span>
                    <span className="font-medium">{data.costs.living.transport}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Personal:</span>
                    <span className="font-medium">{data.costs.living.personal}</span>
                  </div>
                  <div className="border-t pt-2 mt-3">
                    <div className="flex justify-between font-semibold">
                      <span>Total Monthly:</span>
                      <span className="text-blue-600">{data.costs.living.total}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Top Universities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.topUniversities.map((university, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{university.name}</h3>
                  <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-medium">
                    {university.ranking}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Popular Programs:</h4>
                  <div className="flex flex-wrap gap-2">
                    {university.specialties.map((specialty, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Visa Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Plane className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Visa Type</h3>
                    <p className="text-gray-600">{data.visaInfo.type}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-teal-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Processing Time</h3>
                    <p className="text-gray-600">{data.visaInfo.processingTime}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Calendar className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Validity</h3>
                    <p className="text-gray-600">{data.visaInfo.validity}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Work Rights</h3>
                    <p className="text-gray-600">{data.visaInfo.workRights}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Award className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Post-Study Work</h3>
                    <p className="text-gray-600">{data.visaInfo.postStudyWork}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scholarships */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Scholarship Opportunities</h2>
              
              <div className="space-y-6">
                {data.scholarships.map((scholarship, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">{scholarship.name}</h3>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-green-600 font-semibold">{scholarship.amount}</span>
                      <span className="text-sm text-gray-500">{scholarship.eligibility}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Study in {data.name}?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get expert guidance on applications, visas, and everything you need to start your journey to {data.name}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/apply"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Free Consultation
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

export default DestinationDetail;