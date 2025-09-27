const Services = () => {
  const services = [
    {
      title: ['Search engine', 'optimization'],
      bgColor: 'bg-grey',
      textColor: 'text-black',
      tagBg: 'bg-primary-green',
      tagColor: 'text-black',
      linkColor: 'text-black',
      illustration: '/images/tokyo-magnifier-web-search-with-elements-2.png'
    },
    {
      title: ['Pay-per-click', 'advertising'],
      bgColor: 'bg-primary-green',
      textColor: 'text-black',
      tagBg: 'bg-white',
      tagColor: 'text-black',
      linkColor: 'text-black',
      illustration: '/images/tokyo-selecting-a-value-in-the-browser-window-1.png'
    }
    // ,
    // {
    //   title: ['Social Media', 'Marketing'],
    //   bgColor: 'bg-dark',
    //   textColor: 'text-white',
    //   tagBg: 'bg-white',
    //   tagColor: 'text-black',
    //   linkColor: 'text-white',
    //   illustration: '📱'
    // },
    // {
    //   title: ['Email', 'Marketing'],
    //   bgColor: 'bg-grey',
    //   textColor: 'text-black',
    //   tagBg: 'bg-primary-green',
    //   tagColor: 'text-black',
    //   linkColor: 'text-black',
    //   illustration: '📧'
    // },
    // {
    //   title: ['Content', 'Creation'],
    //   bgColor: 'bg-primary-green',
    //   textColor: 'text-black',
    //   tagBg: 'bg-white',
    //   tagColor: 'text-black',
    //   linkColor: 'text-black',
    //   illustration: '✍️'
    // },
    // {
    //   title: ['Analytics and', 'Tracking'],
    //   bgColor: 'bg-dark',
    //   textColor: 'text-white',
    //   tagBg: 'bg-primary-green',
    //   tagColor: 'text-black',
    //   linkColor: 'text-white',
    //   illustration: '�'
    // }
  ]

  return (
    <section id="services" className="py-8 sm:py-12 md:py-20 bg-white w-full">
      <div className="w-full max-w-none xl:max-w-screen-2xl mx-auto px-4 sm:px-2 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-flex items-center bg-primary-green px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-black">Services</h2>
          </div>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black max-w-4xl mx-auto px-4 sm:px-0">
            At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`${service.bgColor} ${service.textColor} rounded-[25px] sm:rounded-[35px] lg:rounded-[45px] p-4 sm:p-6 md:p-8 lg:p-12 border border-dark shadow-[0_3px_0_0_rgba(25,26,35,1)] sm:shadow-[0_5px_0_0_rgba(25,26,35,1)] hover:translate-y-1 hover:shadow-[0_2px_0_0_rgba(25,26,35,1)] sm:hover:shadow-[0_4px_0_0_rgba(25,26,35,1)] transition-all duration-200`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-6 lg:gap-8">
                <div className="flex-1 w-full sm:w-auto">
                  {/* Service Title as Tags */}
                  <div className="flex flex-col gap-1.5 sm:gap-2 mb-6 sm:mb-8">
                    {service.title.map((word, wordIndex) => (
                      <div 
                        key={wordIndex}
                        className={`${service.tagBg} px-2 py-1 rounded-lg inline-block w-fit`}
                      >
                        <span className={`text-base sm:text-lg md:text-xl lg:text-2xl font-medium ${service.tagColor}`}>
                          {word}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Learn More Link */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-dark rounded-full flex items-center justify-center flex-shrink-0">
                      <img 
                        src="/svgs/top-right-arroww.svg" 
                        alt="Arrow" 
                        className="w-4 h-4 sm:w-5 sm:h-5 filter brightness-0 invert"
                      />
                    </div>
                    <span className={`text-base sm:text-lg md:text-xl font-medium ${service.linkColor}`}>
                      Learn more
                    </span>
                  </div>
                </div>
                
                {/* Illustration */}
                <div className="flex-shrink-0 self-center sm:self-start">
                  {service.illustration.startsWith('/images/') ? (
                    <div className="w-24 h-18 sm:w-28 sm:h-20 md:w-32 md:h-24 lg:w-40 lg:h-32 xl:w-48 xl:h-36">
                      <img 
                        src={service.illustration} 
                        alt={`${service.title.join(' ')} illustration`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl opacity-80">
                      {service.illustration}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services