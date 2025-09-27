import { useState } from 'react'

const Process = () => {
  const [expandedStep, setExpandedStep] = useState(0)

  const processSteps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
    },
    {
      number: '02',
      title: 'Research and Strategy Development',
      description: 'We conduct thorough research on your industry, competitors, and target audience to develop a comprehensive strategy that will help you achieve your marketing goals effectively.'
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'Our team implements the strategy across all chosen channels, ensuring consistent messaging and optimal performance through careful monitoring and adjustments.'
    },
    {
      number: '04',
      title: 'Monitoring and Optimization',
      description: 'We continuously monitor campaign performance and make data-driven optimizations to ensure maximum ROI and achievement of your business objectives.'
    },
    {
      number: '05',
      title: 'Reporting and Communication',
      description: 'Regular reports and communication keep you informed about campaign progress, results, and recommendations for future improvements.'
    },
    {
      number: '06',
      title: 'Continual Improvement',
      description: 'We believe in continuous improvement and regularly analyze results to refine strategies and tactics for even better performance.'
    }
  ]

  return (
    <section className="py-8 sm:py-12 md:py-20 bg-white w-full">
      <div className="w-full max-w-none xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-flex items-center bg-primary-green px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-black">Our Working Process</h2>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Step-by-Step Guide to Achieving Your Business Goals
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-4 sm:space-y-5 md:space-y-7">
          {processSteps.map((step, index) => (
            <div 
              key={index}
              className={`
                border border-dark rounded-[25px] sm:rounded-[35px] lg:rounded-[45px] p-4 sm:p-6 md:p-8 lg:p-10 shadow-custom transition-all duration-300
                ${expandedStep === index ? 'bg-primary-green' : 'bg-grey'}
              `}
            >
              <div className="flex justify-between items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4 md:gap-6 flex-1 min-w-0">
                  <span className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-medium text-dark flex-shrink-0">{step.number}</span>
                  <h3 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-medium text-dark leading-tight">{step.title}</h3>
                </div>
                
                <button 
                  onClick={() => setExpandedStep(expandedStep === index ? -1 : index)}
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-grey border border-dark rounded-full flex items-center justify-center hover:bg-primary-green transition-colors flex-shrink-0"
                  aria-label={expandedStep === index ? 'Collapse step' : 'Expand step'}
                >
                  <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-dark">
                    {expandedStep === index ? '−' : '+'}
                  </span>
                </button>
              </div>
              
              {expandedStep === index && (
                <div className="mt-4 sm:mt-5 md:mt-7 pt-4 sm:pt-5 md:pt-7 border-t border-dark">
                  <p className="text-sm sm:text-base md:text-lg text-dark leading-relaxed">
                    {step.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process