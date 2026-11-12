const projects = [
  {
    category: 'E-Commerce',
    title: 'Online Retail Platform',
    description: 'Complete digital transformation including website redesign, SEO optimization, and social media strategy.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    category: 'Healthcare',
    title: 'Medical Practice Website',
    description: 'Modern, accessible website with patient portal, appointment booking, and content management system.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    category: 'Technology',
    title: 'SaaS Product Launch',
    description: 'Full digital marketing campaign including content creation, paid advertising, and conversion optimization.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    category: 'Hospitality',
    title: 'Restaurant Chain Marketing',
    description: 'Social media management, local SEO, and influencer partnerships driving foot traffic and online orders.',
    color: 'from-orange-500 to-red-500',
  },
  {
    category: 'Education',
    title: 'Online Learning Platform',
    description: 'Custom web application with video hosting, user management, and integrated payment processing.',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    category: 'Real Estate',
    title: 'Property Showcase Site',
    description: 'Interactive property listings with virtual tours, advanced search, and lead generation tools.',
    color: 'from-teal-500 to-cyan-500',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Work</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sample project types we excel at delivering
          </p>
          <p className="text-sm text-gray-500 mt-2 italic">
            * These are example project categories to showcase our capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 hover:shadow-2xl transition-all duration-300"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} opacity-90 group-hover:opacity-100 transition-opacity duration-300`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
