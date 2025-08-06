import React from 'react';
import { CheckCircle, Users, Award, Globe, FileText, Plane, Home, Smartphone } from 'lucide-react';

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive support for every step of your study abroad journey. 
              From initial counseling to post-arrival assistance, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                icon: Users,
                title: 'Free Career Counseling',
                description: 'Get personalized guidance from our expert counselors to choose the right course, university, and destination based on your academic background, career goals, and budget.',
                features: [
                  'One-on-one counseling sessions',
                  'Career assessment and profiling',
                  'Course and university matching',
                  'Scholarship opportunity identification',
                  'Timeline planning and roadmap'
                ],
                color: 'bg-blue-500'
              },
              {
                icon: Award,
                title: 'University Application Assistance',
                description: 'Complete support for university applications with expert guidance on documentation, essays, and admission procedures to maximize your chances of acceptance.',
                features: [
                  'University selection and shortlisting',
                  'Application form completion',
                  'Document verification and preparation',
                  'Application tracking and follow-up',
                  'Multiple university applications'
                ],
                color: 'bg-teal-500'
              },
              {
                icon: FileText,
                title: 'Statement of Purpose & Essays',
                description: 'Professional assistance in crafting compelling SOPs, personal statements, and application essays that showcase your unique story and aspirations.',
                features: [
                  'Personalized SOP writing',
                  'Essay editing and proofreading',
                  'Multiple draft revisions',
                  'University-specific customization',
                  'Professional writing standards'
                ],
                color: 'bg-purple-500'
              },
              {
                icon: Globe,
                title: 'Visa Processing',
                description: 'End-to-end visa support with 95% success rate. Our experienced team handles all aspects of visa applications with meticulous attention to detail.',
                features: [
                  'Visa application preparation',
                  'Document checklist and verification',
                  'Interview preparation and coaching',
                  'Application submission assistance',
                  'Status tracking and updates'
                ],
                color: 'bg-orange-500'
              },
              {
                icon: CheckCircle,
                title: 'Test Preparation (IELTS/TOEFL)',
                description: 'Comprehensive test preparation with experienced instructors, proven strategies, and practice materials to achieve your target scores.',
                features: [
                  'Diagnostic assessment tests',
                  'Personalized study plans',
                  'Expert instructor guidance',
                  'Practice tests and mock exams',
                  'Score improvement guarantee'
                ],
                color: 'bg-green-500'
              },
              {
                icon: Plane,
                title: 'Pre-Departure Briefing',
                description: 'Comprehensive orientation sessions to prepare you for life in your destination country, covering cultural, academic, and practical aspects.',
                features: [
                  'Cultural orientation sessions',
                  'Academic system briefing',
                  'Legal and immigration guidance',
                  'Banking and financial setup',
                  'Travel and packing guidance'
                ],
                color: 'bg-indigo-500'
              },
              {
                icon: Home,
                title: 'Accommodation Assistance',
                description: 'Help finding suitable accommodation options including university halls, private rentals, and homestays with local support networks.',
                features: [
                  'University housing applications',
                  'Private rental assistance',
                  'Homestay arrangements',
                  'Location and safety guidance',
                  'Contract review and support'
                ],
                color: 'bg-red-500'
              },
              {
                icon: Smartphone,
                title: 'Post-Arrival Support',
                description: 'Continued support after you arrive in your destination country, helping with essential services and settling-in procedures.',
                features: [
                  'Airport pickup arrangements',
                  'SIM card and mobile setup',
                  'Bank account opening assistance',
                  'University enrollment support',
                  '24/7 emergency assistance'
                ],
                color: 'bg-pink-500'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className={`${service.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              With years of experience and thousands of successful placements, we provide unmatched expertise and support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                stat: '5000+',
                label: 'Students Placed',
                description: 'Successfully placed students in top universities worldwide'
              },
              {
                stat: '95%',
                label: 'Visa Success Rate',
                description: 'Industry-leading visa approval rate with expert guidance'
              },
              {
                stat: '200+',
                label: 'Partner Universities',
                description: 'Direct partnerships with leading institutions globally'
              },
              {
                stat: '15+',
                label: 'Years Experience',
                description: 'Proven track record of excellence in education consulting'
              }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.stat}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{stat.label}</div>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Service Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to ensure your success at every stage of your study abroad journey.
            </p>
          </div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gray-300 hidden lg:block"></div>

            <div className="space-y-12">
              {[
                {
                  step: '01',
                  title: 'Initial Consultation',
                  description: 'Free consultation to understand your goals, background, and preferences for study abroad.',
                  timeline: 'Week 1'
                },
                {
                  step: '02',
                  title: 'Profile Assessment',
                  description: 'Detailed evaluation of your academic and professional profile to identify suitable options.',
                  timeline: 'Week 1-2'
                },
                {
                  step: '03',
                  title: 'University Selection',
                  description: 'Shortlisting universities and courses based on your profile, preferences, and budget.',
                  timeline: 'Week 2-3'
                },
                {
                  step: '04',
                  title: 'Application Preparation',
                  description: 'Complete assistance with applications, documentation, SOPs, and submission.',
                  timeline: 'Week 3-8'
                },
                {
                  step: '05',
                  title: 'Admission & Offer',
                  description: 'Follow up with universities and secure admission offers for your chosen programs.',
                  timeline: 'Week 8-16'
                },
                {
                  step: '06',
                  title: 'Visa Processing',
                  description: 'Complete visa application support including documentation, interview prep, and submission.',
                  timeline: 'Week 16-20'
                },
                {
                  step: '07',
                  title: 'Pre-Departure',
                  description: 'Orientation, travel arrangements, accommodation, and final preparations.',
                  timeline: 'Week 20-24'
                },
                {
                  step: '08',
                  title: 'Post-Arrival Support',
                  description: 'Continued support after arrival including settlement assistance and emergency help.',
                  timeline: 'Ongoing'
                }
              ].map((process, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col lg:space-x-8`}>
                  {/* Content */}
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} mb-8 lg:mb-0`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                      <div className="text-sm text-blue-600 font-semibold mb-2">{process.timeline}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                      <p className="text-gray-600">{process.description}</p>
                    </div>
                  </div>

                  {/* Step Number */}
                  <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full font-bold text-lg mb-8 lg:mb-0">
                    {process.step}
                  </div>

                  {/* Spacer */}
                  <div className="w-full lg:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your free consultation today and let our experts guide you through every step of your study abroad journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Book Free Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Download Service Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;