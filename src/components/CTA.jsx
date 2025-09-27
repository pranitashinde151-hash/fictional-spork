const CTA = () => {
  return (
    <section className="py-8 sm:py-12 md:py-20 bg-white w-full">
      <div className="w-full max-w-none xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="bg-grey rounded-[25px] sm:rounded-[35px] lg:rounded-[45px] p-6 sm:p-8 md:p-12 lg:p-16 text-center border border-dark shadow-[0_3px_0_0_rgba(25,26,35,1)] sm:shadow-[0_5px_0_0_rgba(25,26,35,1)]">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-black mb-4 sm:mb-6">
            Let's make things happen
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-black max-w-xl lg:max-w-2xl mx-auto mb-6 sm:mb-8 px-4 sm:px-0">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <button className="bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:bg-gray-800 transition-colors w-full sm:w-auto">
            Get your free proposal
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;