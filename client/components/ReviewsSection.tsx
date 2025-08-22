const StarRating = () => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none">
        <path d="M8.145 1.221c.033-.066.084-.122.147-.161a.4.4 0 01.354 0c.063.039.114.095.147.161l1.732 3.51c.114.23.283.43.491.582.208.151.45.25.705.287l3.875.567c.073.01.142.041.199.089.056.048.099.111.122.181.023.071.026.146.008.218-.018.072-.056.138-.109.19l-2.802 2.729c-.185.18-.323.403-.403.648-.08.245-.099.506-.055.76l.661 3.855c.013.074.005.149-.023.218-.028.07-.075.129-.135.173-.06.044-.132.07-.206.075-.074.005-.148-.011-.214-.046l-3.464-1.821a1.4 1.4 0 00-.743 0l-3.463 1.821c-.065.035-.14.051-.214.046-.074-.005-.146-.031-.206-.075-.06-.044-.107-.103-.135-.173-.028-.069-.036-.144-.023-.218l.661-3.855c.044-.255.025-.515-.055-.76-.08-.245-.218-.468-.403-.648L1.121 6.846c-.053-.052-.091-.118-.109-.19-.018-.072-.015-.147.008-.218.023-.07.066-.133.122-.181.057-.048.126-.079.199-.089l3.875-.567c.255-.037.497-.136.705-.287.208-.152.377-.352.491-.582L8.145 1.221z" fill="#FFD700" stroke="#FFD700" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ))}
  </div>
);

const ReviewCard = () => (
  <div className="bg-white rounded-[5px] shadow-[0_0_10px_-2px_rgba(0,0,0,0.25)] p-4 min-h-[199px]"> {/* Changed from fixed height to min-height */}
    {/* Profile */}
    <div className="flex items-start gap-4 mb-4">
      <div className="w-[60px] h-[60px] rounded-full bg-gray-300 border border-black/10 flex-shrink-0"></div> {/* Added flex-shrink-0 to prevent profile image from shrinking */}
      <div className="flex-1"> {/* Added flex-1 to allow text area to take remaining space */}
        <h3 className="font-kanit text-xl font-normal text-black">Atul Kumar Patel</h3>
        <p className="font-kanit text-[15px] font-light text-black">5 Review Wrote</p>
        <div className="flex items-center gap-2 mt-2">
          <StarRating />
          <span className="font-kanit text-[18px] font-light text-blue-500">Shreeji Library</span>
        </div>
      </div>
    </div>
    
    {/* Review text */}
    <p className="font-kanit text-[18px] font-light text-black leading-relaxed break-words"> {/* Added break-words to handle long text properly */}
      I had a fantastic experience! The team was professional, timely, and exceeded my expectations. 
      Everything was handled with great attention to detail. I'd highly recommend them to anyone 
      looking for quality service and reliability.
    </p>
  </div>
);

export default function ReviewsSection() {
  return (
    <div className="w-full max-w-[802px]">
      <h2 className="font-kanit text-[25px] font-normal text-black mb-6">Recent Review</h2>
      
      <div className="flex flex-col gap-4">
        <ReviewCard />
        <ReviewCard />
        <ReviewCard />
        <ReviewCard />
        <ReviewCard />
      </div>
    </div>
  );
}