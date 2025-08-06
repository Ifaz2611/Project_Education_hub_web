import React, { useState } from 'react';
import { Calculator, DollarSign, GraduationCap, MapPin, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

const CalculatorsPage = () => {
  const [activeCalculator, setActiveCalculator] = useState('cost');

  // Cost Calculator State
  const [costData, setCostData] = useState({
    country: '',
    level: '',
    field: '',
    duration: '',
    lifestyle: 'moderate'
  });

  const [costResult, setCostResult] = useState(null);

  // CGPA Calculator State
  const [cgpaData, setCgpaData] = useState({
    grades: [{ credit: '', grade: '' }]
  });

  const [cgpaResult, setCgpaResult] = useState(null);

  // Eligibility Calculator State
  const [eligibilityData, setEligibilityData] = useState({
    cgpa: '',
    ielts: '',
    experience: '',
    country: '',
    level: ''
  });

  const [eligibilityResult, setEligibilityResult] = useState(null);

  // Cost Calculator Logic
  const calculateCost = () => {
    const { country, level, duration, lifestyle } = costData;
    
    if (!country || !level || !duration) return;

    const tuitionRates = {
      uk: { undergraduate: 20000, postgraduate: 25000, mba: 45000 },
      usa: { undergraduate: 40000, postgraduate: 45000, mba: 80000 },
      canada: { undergraduate: 22000, postgraduate: 28000, mba: 55000 },
      australia: { undergraduate: 30000, postgraduate: 35000, mba: 70000 },
      japan: { undergraduate: 8000, postgraduate: 10000, mba: 25000 },
      malaysia: { undergraduate: 8000, postgraduate: 12000, mba: 20000 }
    };

    const livingCosts = {
      uk: { low: 800, moderate: 1200, high: 1800 },
      usa: { low: 1200, moderate: 1800, high: 2500 },
      canada: { low: 900, moderate: 1300, high: 1800 },
      australia: { low: 1000, moderate: 1500, high: 2200 },
      japan: { low: 800, moderate: 1200, high: 1800 },
      malaysia: { low: 400, moderate: 600, high: 900 }
    };

    const years = parseInt(duration);
    const tuition = tuitionRates[country][level] * years;
    const living = livingCosts[country][lifestyle] * 12 * years;
    const total = tuition + living;

    setCostResult({
      tuition: tuition.toLocaleString(),
      living: living.toLocaleString(),
      total: total.toLocaleString(),
      currency: country === 'usa' ? 'USD' : country === 'uk' ? 'GBP' : country === 'canada' ? 'CAD' : country === 'australia' ? 'AUD' : country === 'japan' ? 'JPY' : 'MYR'
    });
  };

  // CGPA Calculator Logic
  const calculateCGPA = () => {
    const validGrades = cgpaData.grades.filter(g => g.credit && g.grade);
    
    if (validGrades.length === 0) return;

    const gradePoints = { A: 4.0, B: 3.0, C: 2.0, D: 1.0, F: 0.0 };
    
    let totalCredits = 0;
    let totalPoints = 0;

    validGrades.forEach(g => {
      const credit = parseFloat(g.credit);
      const points = gradePoints[g.grade] || 0;
      totalCredits += credit;
      totalPoints += credit * points;
    });

    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
    setCgpaResult({ cgpa, totalCredits: totalCredits.toFixed(1) });
  };

  // Eligibility Calculator Logic
  const calculateEligibility = () => {
    const { cgpa, ielts, experience, country, level } = eligibilityData;
    
    if (!cgpa || !ielts || !country || !level) return;

    const minRequirements = {
      uk: { undergraduate: { cgpa: 3.0, ielts: 6.0 }, postgraduate: { cgpa: 3.2, ielts: 6.5 } },
      usa: { undergraduate: { cgpa: 3.0, ielts: 6.0 }, postgraduate: { cgpa: 3.0, ielts: 6.5 } },
      canada: { undergraduate: { cgpa: 2.8, ielts: 6.0 }, postgraduate: { cgpa: 3.0, ielts: 6.5 } },
      australia: { undergraduate: { cgpa: 3.0, ielts: 6.0 }, postgraduate: { cgpa: 3.0, ielts: 6.5 } },
      japan: { undergraduate: { cgpa: 2.8, ielts: 5.5 }, postgraduate: { cgpa: 3.0, ielts: 6.0 } },
      malaysia: { undergraduate: { cgpa: 2.5, ielts: 5.5 }, postgraduate: { cgpa: 2.8, ielts: 6.0 } }
    };

    const requirements = minRequirements[country][level];
    const cgpaScore = parseFloat(cgpa);
    const ieltsScore = parseFloat(ielts);
    
    const cgpaEligible = cgpaScore >= requirements.cgpa;
    const ieltsEligible = ieltsScore >= requirements.ielts;
    
    let score = 0;
    if (cgpaEligible) score += 40;
    if (ieltsEligible) score += 40;
    if (experience === 'yes') score += 20;

    let status, recommendations;
    
    if (score >= 80) {
      status = 'excellent';
      recommendations = ['You have excellent chances of admission!', 'Apply to top universities', 'Consider scholarship opportunities'];
    } else if (score >= 60) {
      status = 'good';
      recommendations = ['Good chances of admission', 'Focus on strong application materials', 'Consider multiple universities'];
    } else {
      status = 'needs-improvement';
      recommendations = ['Work on improving your profile', 'Consider English test retake if needed', 'Look into foundation programs'];
    }

    setEligibilityResult({
      score,
      status,
      cgpaEligible,
      ieltsEligible,
      recommendations
    });
  };

  const addGrade = () => {
    setCgpaData({
      ...cgpaData,
      grades: [...cgpaData.grades, { credit: '', grade: '' }]
    });
  };

  const removeGrade = (index) => {
    setCgpaData({
      ...cgpaData,
      grades: cgpaData.grades.filter((_, i) => i !== index)
    });
  };

  const updateGrade = (index, field, value) => {
    const newGrades = cgpaData.grades.map((grade, i) => 
      i === index ? { ...grade, [field]: value } : grade
    );
    setCgpaData({ ...cgpaData, grades: newGrades });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Study Abroad Calculators</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Plan your study abroad journey with our comprehensive calculators. 
              Get accurate cost estimates, calculate your CGPA, and check your eligibility.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Tabs */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'cost', name: 'Cost Calculator', icon: DollarSign },
              { id: 'cgpa', name: 'CGPA Calculator', icon: GraduationCap },
              { id: 'eligibility', name: 'Eligibility Checker', icon: CheckCircle }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCalculator(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeCalculator === tab.id 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Cost Calculator */}
          {activeCalculator === 'cost' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center space-x-3 mb-8">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <DollarSign className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Study Cost Calculator</h2>
                  <p className="text-gray-600">Calculate the total cost of studying abroad including tuition and living expenses</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Study Destination</label>
                    <select
                      value={costData.country}
                      onChange={(e) => setCostData({...costData, country: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Country</option>
                      <option value="uk">United Kingdom</option>
                      <option value="usa">United States</option>
                      <option value="canada">Canada</option>
                      <option value="australia">Australia</option>
                      <option value="japan">Japan</option>
                      <option value="malaysia">Malaysia</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Study Level</label>
                    <select
                      value={costData.level}
                      onChange={(e) => setCostData({...costData, level: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Level</option>
                      <option value="undergraduate">Undergraduate</option>
                      <option value="postgraduate">Postgraduate</option>
                      <option value="mba">MBA</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Course Duration (Years)</label>
                    <select
                      value={costData.duration}
                      onChange={(e) => setCostData({...costData, duration: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Duration</option>
                      <option value="1">1 Year</option>
                      <option value="2">2 Years</option>
                      <option value="3">3 Years</option>
                      <option value="4">4 Years</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Lifestyle</label>
                    <select
                      value={costData.lifestyle}
                      onChange={(e) => setCostData({...costData, lifestyle: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="low">Budget</option>
                      <option value="moderate">Moderate</option>
                      <option value="high">Comfortable</option>
                    </select>
                  </div>

                  <button
                    onClick={calculateCost}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Calculate Total Cost
                  </button>
                </div>

                <div>
                  {costResult && (
                    <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Tuition Fees:</span>
                          <span className="font-semibold">{costResult.currency} {costResult.tuition}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Living Expenses:</span>
                          <span className="font-semibold">{costResult.currency} {costResult.living}</span>
                        </div>
                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-900">Total Cost:</span>
                            <span className="text-2xl font-bold text-blue-600">{costResult.currency} {costResult.total}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 p-4 bg-white rounded-lg">
                        <p className="text-sm text-gray-600">
                          <strong>Note:</strong> This is an estimate based on average costs. 
                          Actual expenses may vary depending on university, location, and personal spending habits.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* CGPA Calculator */}
          {activeCalculator === 'cgpa' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center space-x-3 mb-8">
                <div className="bg-teal-100 p-3 rounded-lg">
                  <GraduationCap className="h-8 w-8 text-teal-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">CGPA Calculator</h2>
                  <p className="text-gray-600">Calculate your Cumulative Grade Point Average based on your course grades</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="space-y-4 mb-6">
                    {cgpaData.grades.map((grade, index) => (
                      <div key={index} className="flex space-x-4 items-center">
                        <input
                          type="number"
                          placeholder="Credit Hours"
                          value={grade.credit}
                          onChange={(e) => updateGrade(index, 'credit', e.target.value)}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                        <select
                          value={grade.grade}
                          onChange={(e) => updateGrade(index, 'grade', e.target.value)}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        >
                          <option value="">Grade</option>
                          <option value="A">A (4.0)</option>
                          <option value="B">B (3.0)</option>
                          <option value="C">C (2.0)</option>
                          <option value="D">D (1.0)</option>
                          <option value="F">F (0.0)</option>
                        </select>
                        {cgpaData.grades.length > 1 && (
                          <button
                            onClick={() => removeGrade(index)}
                            className="text-red-600 hover:text-red-800 px-3 py-2"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex space-x-4 mb-6">
                    <button
                      onClick={addGrade}
                      className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Add Course
                    </button>
                    <button
                      onClick={calculateCGPA}
                      className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors"
                    >
                      Calculate CGPA
                    </button>
                  </div>
                </div>

                <div>
                  {cgpaResult && (
                    <div className="bg-gradient-to-br from-teal-50 to-green-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">Your CGPA Result</h3>
                      <div className="text-center mb-6">
                        <div className="text-4xl font-bold text-teal-600 mb-2">{cgpaResult.cgpa}</div>
                        <div className="text-gray-600">out of 4.0</div>
                      </div>
                      <div className="space-y-2 mb-6">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Credit Hours:</span>
                          <span className="font-semibold">{cgpaResult.totalCredits}</span>
                        </div>
                      </div>
                      
                      <div className="bg-white p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">CGPA Scale Reference:</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>3.5 - 4.0: Excellent (First Class)</div>
                          <div>3.0 - 3.49: Good (Second Class Upper)</div>
                          <div>2.5 - 2.99: Average (Second Class Lower)</div>
                          <div>2.0 - 2.49: Below Average (Third Class)</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Eligibility Calculator */}
          {activeCalculator === 'eligibility' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center space-x-3 mb-8">
                <div className="bg-green-100 p-3 rounded-lg">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Eligibility Checker</h2>
                  <p className="text-gray-600">Check your eligibility for studying abroad based on your academic profile</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your CGPA</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="e.g., 3.5"
                      value={eligibilityData.cgpa}
                      onChange={(e) => setEligibilityData({...eligibilityData, cgpa: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">IELTS Score</label>
                    <input
                      type="number"
                      step="0.5"
                      placeholder="e.g., 7.0"
                      value={eligibilityData.ielts}
                      onChange={(e) => setEligibilityData({...eligibilityData, ielts: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Work Experience</label>
                    <select
                      value={eligibilityData.experience}
                      onChange={(e) => setEligibilityData({...eligibilityData, experience: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select Experience</option>
                      <option value="no">No Experience</option>
                      <option value="yes">1+ Years Experience</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Target Country</label>
                    <select
                      value={eligibilityData.country}
                      onChange={(e) => setEligibilityData({...eligibilityData, country: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select Country</option>
                      <option value="uk">United Kingdom</option>
                      <option value="usa">United States</option>
                      <option value="canada">Canada</option>
                      <option value="australia">Australia</option>
                      <option value="japan">Japan</option>
                      <option value="malaysia">Malaysia</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Study Level</label>
                    <select
                      value={eligibilityData.level}
                      onChange={(e) => setEligibilityData({...eligibilityData, level: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select Level</option>
                      <option value="undergraduate">Undergraduate</option>
                      <option value="postgraduate">Postgraduate</option>
                    </select>
                  </div>

                  <button
                    onClick={calculateEligibility}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Check Eligibility
                  </button>
                </div>

                <div>
                  {eligibilityResult && (
                    <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">Eligibility Assessment</h3>
                      
                      <div className="text-center mb-6">
                        <div className="text-3xl font-bold text-green-600 mb-2">{eligibilityResult.score}%</div>
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          eligibilityResult.status === 'excellent' ? 'bg-green-100 text-green-800' :
                          eligibilityResult.status === 'good' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {eligibilityResult.status === 'excellent' && <CheckCircle className="h-4 w-4 mr-1" />}
                          {eligibilityResult.status === 'needs-improvement' && <AlertCircle className="h-4 w-4 mr-1" />}
                          {eligibilityResult.status.toUpperCase().replace('-', ' ')}
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">CGPA Requirement:</span>
                          <span className={`flex items-center ${eligibilityResult.cgpaEligible ? 'text-green-600' : 'text-red-600'}`}>
                            {eligibilityResult.cgpaEligible ? <CheckCircle className="h-4 w-4 mr-1" /> : <AlertCircle className="h-4 w-4 mr-1" />}
                            {eligibilityResult.cgpaEligible ? 'Met' : 'Not Met'}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">IELTS Requirement:</span>
                          <span className={`flex items-center ${eligibilityResult.ieltsEligible ? 'text-green-600' : 'text-red-600'}`}>
                            {eligibilityResult.ieltsEligible ? <CheckCircle className="h-4 w-4 mr-1" /> : <AlertCircle className="h-4 w-4 mr-1" />}
                            {eligibilityResult.ieltsEligible ? 'Met' : 'Not Met'}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Recommendations:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {eligibilityResult.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start">
                              <TrendingUp className="h-4 w-4 mt-0.5 mr-2 text-blue-500 flex-shrink-0" />
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Additional Tools */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">More Planning Tools</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Additional resources to help you plan and prepare for your study abroad journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: 'University Finder',
                description: 'Find universities that match your profile and preferences across different countries.',
                color: 'bg-purple-500',
                available: false
              },
              {
                icon: Calendar,
                title: 'Application Timeline',
                description: 'Get a personalized timeline for applications, tests, and visa processes.',
                color: 'bg-orange-500',
                available: false
              },
              {
                icon: TrendingUp,
                title: 'Scholarship Matcher',
                description: 'Discover scholarships and funding opportunities based on your profile.',
                color: 'bg-pink-500',
                available: false
              }
            ].map((tool, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className={`${tool.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <tool.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{tool.title}</h3>
                <p className="text-gray-600 mb-4">{tool.description}</p>
                <button 
                  className={`w-full py-2 rounded-lg font-semibold transition-colors ${
                    tool.available 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!tool.available}
                >
                  {tool.available ? 'Try Now' : 'Coming Soon'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Need Personalized Guidance?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our calculators provide estimates, but every student's journey is unique. 
            Get personalized guidance from our expert counselors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Book Free Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Download Planning Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalculatorsPage;