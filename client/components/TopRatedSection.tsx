import { useState } from "react";
import { Phone, ChevronLeft, ChevronRight } from "lucide-react";

const StarRating = () => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none">
        <path d="M8.145 1.221c.033-.066.084-.122.147-.161a.4.4 0 01.354 0c.063.039.114.095.147.161l1.732 3.51c.114.23.283.43.491.582.208.151.45.25.705.287l3.875.567c.073.01.142.041.199.089.056.048.099.111.122.181.023.071.026.146.008.218-.018.072-.056.138-.109.19l-2.802 2.729c-.185.18-.323.403-.403.648-.08.245-.099.506-.055.76l.661 3.855c.013.074.005.149-.023.218-.028.07-.075.129-.135.173-.06.044-.132.07-.206.075-.074.005-.148-.011-.214-.046l-3.464-1.821a1.4 1.4 0 00-.743 0l-3.463 1.821c-.065.035-.14.051-.214.046-.074-.005-.146-.031-.206-.075-.06-.044-.107-.103-.135-.173-.028-.069-.036-.144-.023-.218l.661-3.855c.044-.255.025-.515-.055-.76-.08-.245-.218-.468-.403-.648L1.121 6.846c-.053-.052-.091-.118-.109-.19-.018-.072-.015-.147.008-.218.023-.07.066-.133.122-.181.057-.048.126-.079.199-.089l3.875-.567c.255-.037.497-.136.705-.287.208-.152.377-.352.491-.582L8.145 1.221z" fill="#FFD700" stroke="#FFD700" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ))}
  </div>
);

const LibraryCard = ({ name = "Shreeji Library", location = "Ashok Nagar, Hari Nagar, Delhi", rating = "4.9", reviews = "15 Rating and Review" }) => (
  <div className="relative flex-shrink-0 w-[330px]">
    <div className="w-[330px] h-[350px] bg-white rounded-[5px] shadow-[0_0_6px_0_rgba(0,0,0,0.25)] relative"> {/* Further increased card height to contain all content */}
      {/* Library image */}
      <img 
        src="https://api.builder.io/api/v1/image/assets/TEMP/fce153e2ec2194647d47eb7fab7b9031903cc601?width=660" 
        alt="Library" 
        className="w-full h-[144px] object-cover rounded-t-[5px]"
      />
      
      {/* Profile image */}
      <div className="w-[60px] h-[60px] rounded-full border border-black/10 absolute left-[9px] top-[114px] bg-gray-300 overflow-hidden"> {/* Adjusted profile position */}
        <div className="w-full h-full bg-gray-400"></div>
      </div>
      
      {/* Content */}
      <div className="p-4 pt-12"> {/* Adjusted top padding to accommodate profile image */}
        <h3 className="font-kanit text-xl font-normal text-black">{name}</h3>
        <p className="font-kanit text-[15px] font-light text-black mb-2">{location}</p>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-green-500 rounded-[3px] px-2 py-1 flex items-center gap-1">
            <span className="font-kanit text-[15px] text-white">{rating}</span>
            <div className="w-[15px] h-[15px]">
              <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
                <path d="M8.145 1.221c.033-.066.084-.122.147-.161a.4.4 0 01.354 0c.063.039.114.095.147.161l1.732 3.51c.114.23.283.43.491.582.208.151.45.25.705.287l3.875.567c.073.01.142.041.199.089.056.048.099.111.122.181.023.071.026.146.008.218-.018.072-.056.138-.109.19l-2.802 2.729c-.185.18-.323.403-.403.648-.08.245-.099.506-.055.76l.661 3.855c.013.074.005.149-.023.218-.028.07-.075.129-.135.173-.06.044-.132.07-.206.075-.074.005-.148-.011-.214-.046l-3.464-1.821a1.4 1.4 0 00-.743 0l-3.463 1.821c-.065.035-.14.051-.214.046-.074-.005-.146-.031-.206-.075-.06-.044-.107-.103-.135-.173-.028-.069-.036-.144-.023-.218l.661-3.855c.044-.255.025-.515-.055-.76-.08-.245-.218-.468-.403-.648L1.121 6.846c-.053-.052-.091-.118-.109-.19-.018-.072-.015-.147.008-.218.023-.07.066-.133.122-.181.057-.048.126-.079.199-.089l3.875-.567c.255-.037.497-.136.705-.287.208-.152.377-.352.491-.582L8.145 1.221z" fill="white"/>
              </svg>
            </div>
          </div>
          <span className="font-kanit text-[15px] text-black">{reviews}</span>
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-4 mt-4">
          <button className="bg-blue-500 text-white font-kanit text-[16px] px-3 py-2 rounded-[5px] flex items-center gap-2 hover:bg-blue-600 transition-colors">
            <Phone className="w-[18px] h-[18px]" />
            Enquire Now
          </button>
          <button className="bg-green-500 text-white font-kanit text-[18px] px-3 py-2 rounded-[5px] flex items-center gap-2 hover:bg-green-600 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            Whatsapp
          </button>
        </div>
      </div>
    </div>
    
    {/* Top badge */}
    <div className="absolute -top-3 -right-3 w-[74px] h-[26px] bg-yellow-500 rotate-45 flex items-center justify-center">
      <span className="font-kanit text-[12px] text-white font-medium -rotate-45">Top</span>
    </div>
  </div>
);

export default function TopRatedSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Sample data for 6 libraries to demonstrate sliding
  const libraries = [
    { name: "Shreeji Library", location: "Ashok Nagar, Hari Nagar, Delhi", rating: "4.9", reviews: "15 Rating and Review" },
    { name: "Central Library", location: "Connaught Place, New Delhi", rating: "4.8", reviews: "23 Rating and Review" },
    { name: "Knowledge Hub", location: "Karol Bagh, Delhi", rating: "4.7", reviews: "18 Rating and Review" },
    { name: "Study Corner", location: "Lajpat Nagar, Delhi", rating: "4.6", reviews: "12 Rating and Review" },
    { name: "Book Haven", location: "Rajouri Garden, Delhi", rating: "4.8", reviews: "20 Rating and Review" },
    { name: "Learning Center", location: "Dwarka, New Delhi", rating: "4.9", reviews: "25 Rating and Review" }
  ];

  const maxIndex = Math.max(0, libraries.length - 3); // Can slide until last 3 items are visible
  
  const handlePrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };
  
  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-kanit text-[30px] font-normal text-black text-center mb-16">
          Top Rated Libraries in Delhi
        </h2>
        
        <div className="relative min-h-[420px]"> {/* Further increased minimum height to match new card height */}
          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center transition-all ${
              currentIndex === 0 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:bg-gray-50 hover:shadow-xl'
            }`}
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center transition-all ${
              currentIndex >= maxIndex 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:bg-gray-50 hover:shadow-xl'
            }`}
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
          
          {/* Slider Container */}
          <div className="overflow-hidden mx-16 py-8"> {/* Increased padding for better spacing and full card visibility */}
            <div 
              className="flex gap-8 transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * (330 + 32)}px)` // 330px card width + 32px gap (8 * 4px)
              }}
            >
              {libraries.map((library, index) => (
                <LibraryCard
                  key={index}
                  name={library.name}
                  location={library.location}
                  rating={library.rating}
                  reviews={library.reviews}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}