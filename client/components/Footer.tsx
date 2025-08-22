const popularSearches = [
  "Best coaching in Delhi",
  "Best library in Pune", 
  "Coaching centers near me",
  "Libraries in Lucknow",
  "Top coaching in Mumbai",
  "Nearby libraries in Varanasi"
];

const secondRowSearches = [
  "JEE coaching in Kota",
  "NEET coaching in Patna",
  "Digital libraries in Hyderabad", 
  "Coaching institutes in Jaipur",
  "Study-Friendly Libraries in Bangalore"
];

const SearchTag = ({ text }: { text: string }) => (
  <div className="bg-white border border-black/10 rounded-[5px] px-3 py-2 cursor-pointer hover:bg-gray-50 transition-colors">
    <span className="font-kanit text-[15px] font-light text-black">{text}</span>
  </div>
);

export default function Footer() {
  return (
    <footer className="w-full bg-[#FBFBFB] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Social Media */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-kanit text-xl font-normal text-black">Follow Us On:</span>
            <div className="flex items-center gap-3">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/f2fab9d1e626c41f60bb8b3591f4a338467dad2d?width=70" alt="Facebook" className="w-[35px] h-[35px]" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/06b64652d8ec737b84599ec82634a1c68fbd81b5?width=70" alt="Instagram" className="w-[35px] h-[35px]" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/34426207094d4fb92931efd8a3abc6d36e3329de?width=70" alt="X" className="w-[35px] h-[35px]" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/e1cbe8aaf11a775a640a6867550092e141fdf832?width=70" alt="LinkedIn" className="w-[35px] h-[35px]" />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/18bf1c3626182172806a78d233ef1bda0e55a75b?width=70" alt="YouTube" className="w-[35px] h-[35px]" />
            </div>
          </div>
        </div>

        {/* Popular Searches */}
        <div className="mb-16">
          <h3 className="font-kanit text-xl font-medium text-black mb-6">Popular Searches</h3>
          
          <div className="flex flex-wrap gap-6 mb-6">
            {popularSearches.map((search, index) => (
              <SearchTag key={index} text={search} />
            ))}
          </div>
          
          <div className="flex flex-wrap gap-6 mb-6">
            {secondRowSearches.map((search, index) => (
              <SearchTag key={index} text={search} />
            ))}
          </div>
          
          <div className="flex flex-wrap gap-6">
            {popularSearches.map((search, index) => (
              <SearchTag key={`repeat-${index}`} text={search} />
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-16">
          <p className="font-kanit text-[15px] font-light text-black leading-relaxed mb-8">
            We help you find top-rated libraries and coaching centers across India—quickly, locally, and reliably. 
            Whether you're preparing for competitive exams or simply looking for a quiet study space, our platform 
            connects you with trusted, well-reviewed options in your city. For business owners, we offer a seamless 
            way to list your services, showcase your facilities, and reach thousands of potential students. With 
            features like verified profiles, contact integration, image galleries, and user reviews, we help you 
            build credibility and grow your educational presence online. Whether you're a student searching for 
            guidance or an institute aiming to expand, we're here to bridge the gap between learners and learning spaces.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-kanit text-[15px] font-medium text-black mb-2">For Student</h4>
              <div className="space-y-1">
                <p className="font-kanit text-[15px] font-light text-black">Search Libraries & Coaching Centers</p>
                <p className="font-kanit text-[15px] font-light text-black">Filter by Type & Subject</p>
                <p className="font-kanit text-[15px] font-light text-black">View Details & Reviews</p>
                <p className="font-kanit text-[15px] font-light text-black">Connect Directly</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-kanit text-[15px] font-medium text-black mb-2">For Business Owner (Lib & Coaching)</h4>
              <div className="space-y-1">
                <p className="font-kanit text-[15px] font-light text-black">List Your Service</p>
                <p className="font-kanit text-[15px] font-light text-black">Verified Badges</p>
                <p className="font-kanit text-[15px] font-light text-black">Promote Your Business</p>
                <p className="font-kanit text-[15px] font-light text-black">Reach Local Students</p>
              </div>
            </div>
          </div>
          
          <p className="font-kanit text-[15px] font-light text-black">
            We make it easy to find trusted libraries and coaching centers—and help educational service providers grow online.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-black/10 mb-8"></div>
      </div>
    </footer>
  );
}
