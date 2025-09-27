const About = () => {
  const teamMembers = [
    {
      name: "John Smith",
      role: "CEO and Founder",
      experience: "10+ years of experience in digital marketing",
      image: "👨‍💼"
    },
    {
      name: "Jane Doe", 
      role: "Director of Operations",
      experience: "7+ years of experience in project management",
      image: "👩‍💼"
    },
    {
      name: "Michael Brown",
      role: "Senior SEO Specialist", 
      experience: "5+ years of experience in SEO and content creation",
      image: "👨‍💻"
    },
    {
      name: "Emily Johnson",
      role: "PPC Manager",
      experience: "3+ years of experience in paid search advertising",
      image: "👩‍💻"
    },
    {
      name: "Brian Williams",
      role: "Social Media Specialist",
      experience: "4+ years of experience in social media marketing",
      image: "👨‍🎨"
    },
    {
      name: "Sarah Kim",
      role: "Content Creator",
      experience: "2+ years of experience in writing and content creation",
      image: "👩‍🎨"
    }
  ]

  return (
    <section id="about" className="py-8 sm:py-12 md:py-20 bg-white w-full">
      <div className="w-full max-w-none xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-flex items-center bg-primary-green px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-black">Team</h2>
          </div>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black max-w-4xl mx-auto px-4 sm:px-0">
            Meet the skilled and experienced team behind our successful digital marketing strategies
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-white border border-dark rounded-[25px] sm:rounded-[35px] lg:rounded-[45px] p-4 sm:p-6 lg:p-9 shadow-custom hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-3 sm:gap-4 lg:gap-5">
                <div className="text-4xl sm:text-5xl lg:text-6xl flex-shrink-0">{member.image}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg lg:text-xl font-medium text-dark mb-1 leading-tight">{member.name}</h3>
                  <p className="text-primary-green font-medium mb-2 text-sm sm:text-base leading-tight">{member.role}</p>
                  <div className="w-full h-px bg-dark mb-3 sm:mb-4"></div>
                  <p className="text-dark text-xs sm:text-sm leading-relaxed">{member.experience}</p>
                </div>
              </div>
              <div className="flex justify-end mt-4 sm:mt-6">
                <a href="#" className="text-dark hover:text-primary-green transition-colors" aria-label={`View ${member.name}'s LinkedIn profile`}>
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="px-6 py-3 sm:px-8 sm:py-4 lg:px-9 lg:py-5 bg-dark text-white rounded-xl hover:bg-gray-800 transition-colors text-base sm:text-lg w-full sm:w-auto">
            See all team
          </button>
        </div>
      </div>
    </section>
  )
}

export default About