const features = [
  {
    title: 'Proven Expertise',
    description: 'Our team brings years of experience in digital marketing, web development, and emerging technologies.',
  },
  {
    title: 'Results-Driven Approach',
    description: 'We focus on measurable outcomes that directly impact your bottom line and business growth.',
  },
  {
    title: 'Cutting-Edge Technology',
    description: 'Stay ahead with AI-powered solutions and the latest digital marketing tools and strategies.',
  },
  {
    title: 'Personalized Service',
    description: 'Every business is unique. We craft custom strategies tailored to your specific goals and challenges.',
  },
  {
    title: 'Transparent Communication',
    description: 'Regular updates, detailed reporting, and open dialogue throughout every project.',
  },
  {
    title: 'Full-Service Partner',
    description: 'From strategy to execution, we handle all aspects of your digital presence under one roof.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose DigiHigh Solutions</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Partner with a team committed to your success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
