import { useState } from 'react'

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      quote: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      role: "Marketing Director at XYZ Corp"
    },
    {
      quote: "Positivus has transformed our digital marketing strategy. Their expertise in SEO and social media marketing has doubled our online engagement and significantly improved our brand visibility.",
      author: "Sarah Johnson",
      role: "CEO at TechStart Inc"
    },
    {
      quote: "The team at Positivus is incredibly knowledgeable and dedicated. They took the time to understand our business and delivered results that exceeded our expectations. Our ROI has improved by 150%.",
      author: "Michael Chen",
      role: "E-commerce Manager at RetailPlus"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-8 sm:py-12 md:py-20 bg-white w-full">
      <div className="w-full max-w-none xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-16">
          <div className="inline-flex items-center bg-primary-green px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-black">Testimonials</h2>
          </div>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative bg-dark rounded-[20px] sm:rounded-[25px] md:rounded-[35px] lg:rounded-[45px] p-4 sm:p-6 md:p-12 lg:p-16 text-white">
          <div className="max-w-6xl mx-auto">
            {/* Testimonials Content */}
            <div className="mb-6 sm:mb-8 lg:mb-12">
              <div className="max-w-4xl mx-auto">
                <div className="relative bg-dark border border-primary-green rounded-[20px] sm:rounded-[25px] lg:rounded-[30px] p-4 sm:p-6 md:p-8 mb-4 sm:mb-6">
                  {/* Speech bubble tail */}
                  <div className="absolute -bottom-2 sm:-bottom-3 left-6 -rotate-45 sm:left-8 w-4 h-4 sm:w-6 sm:h-6 bg-dark border-l border-b border-primary-green transform "></div>
                  <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                    "{testimonials[currentSlide].quote}"
                  </p>
                </div>
                <div className="text-center px-2 sm:px-0 left-0 lg lg:text-left">
                  <h4 className="text-base sm:text-lg md:text-xl font-medium text-primary-green mb-1">
                    {testimonials[currentSlide].author}
                  </h4>
                  <p className="text-white text-xs sm:text-sm md:text-base">
                    {testimonials[currentSlide].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              {/* Left Arrow */}
              <button
                onClick={prevSlide}
                className="p-1.5 sm:p-2 text-white hover:text-primary-green transition-colors opacity-50 hover:opacity-100"
                aria-label="Previous testimonial"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Star Navigation Dots */}
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`transition-colors ${
                      index === currentSlide ? 'text-primary-green' : 'text-gray-500'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  >
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                ))}
              </div>

              {/* Right Arrow */}
              <button
                onClick={nextSlide}
                className="p-1.5 sm:p-2 text-white hover:text-primary-green transition-colors"
                aria-label="Next testimonial"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* See All Team Button */}
        <div className="text-center sm:text-right mt-6 sm:mt-8">
          <button className="bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:bg-gray-800 transition-colors w-full sm:w-auto">
            See all team
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials