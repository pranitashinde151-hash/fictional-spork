const Footer = () => {
  return (
    <footer className="w-full py-0">
      <div className="bg-dark rounded-t-[25px] sm:rounded-t-[35px] lg:rounded-t-[45px] pt-8 sm:pt-12 pb-6 sm:pb-8 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 mx-auto max-w-none xl:max-w-screen-2xl">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-16 mb-8 sm:mb-12">
          {/* Left Section - Logo and Navigation */}
          <div className="flex-1">
            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-sm flex items-center justify-center">
                <div className="w-4 h-4 sm:w-6 sm:h-6 bg-primary-green rounded-sm"></div>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-white">Positivus</span>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 lg:gap-8 mb-6 sm:mb-0">
              <a href="#about" className="text-white hover:text-primary-green transition-colors text-base sm:text-lg underline">About us</a>
              <a href="#services" className="text-white hover:text-primary-green transition-colors text-base sm:text-lg underline">Services</a>
              <a href="#cases" className="text-white hover:text-primary-green transition-colors text-base sm:text-lg underline">Use Cases</a>
              <a href="#pricing" className="text-white hover:text-primary-green transition-colors text-base sm:text-lg underline">Pricing</a>
              <a href="#blog" className="text-white hover:text-primary-green transition-colors text-base sm:text-lg underline">Blog</a>
            </nav>

            {/* Social Icons */}
            <div className="flex gap-3 sm:gap-4 mt-6 sm:mt-8">
              <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary-green transition-colors" aria-label="LinkedIn">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-dark" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary-green transition-colors" aria-label="Twitter">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-dark" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary-green transition-colors" aria-label="Pinterest">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-dark" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.222.083.343-.09.378-.293 1.175-.334 1.339-.053.225-.172.271-.402.162-1.499-.698-2.436-2.888-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.357-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right Section - Contact and Newsletter */}
          <div className="flex flex-col xl:flex-row gap-6 sm:gap-8 lg:gap-16">
            {/* Contact Info */}
            <div className="flex-shrink-0">
              <div className="bg-primary-green px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg mb-4 sm:mb-6 inline-block">
                <h3 className="text-lg sm:text-xl font-medium text-black">Contact us:</h3>
              </div>
              <div className="space-y-3 sm:space-y-4 text-white">
                <p className="text-sm sm:text-base lg:text-lg">Email: info@positivus.com</p>
                <p className="text-sm sm:text-base lg:text-lg">Phone: 555-567-8901</p>
                <p className="text-sm sm:text-base lg:text-lg">
                  Address: 1234 Main St<br />
                  Moonstone City, Stardust State 12345
                </p>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="bg-[#292A32] rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 w-full max-w-sm xl:min-w-[300px]">
              <div className="flex flex-col gap-3 sm:gap-4">
                <input 
                  type="email" 
                  placeholder="Email"
                  className="px-4 py-3 sm:px-6 sm:py-4 border border-white rounded-xl sm:rounded-2xl bg-transparent text-white placeholder-white focus:outline-none focus:border-primary-green text-base sm:text-lg"
                />
                <button className="px-4 py-3 sm:px-6 sm:py-4 bg-primary-green text-black rounded-xl sm:rounded-2xl hover:bg-green-400 transition-colors font-medium text-base sm:text-lg">
                  Subscribe to news
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-white text-sm sm:text-base lg:text-lg">© 2023 Positivus. All Rights Reserved.</p>
            <a href="#" className="text-white text-sm sm:text-base lg:text-lg hover:text-primary-green transition-colors underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer