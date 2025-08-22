export default function CategorySection() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row justify-center gap-8 lg:gap-16">
        {/* Libraries Section */}
        <div className="bg-white rounded-[20px] shadow-[0_0_10px_0_rgba(0,0,0,0.25)] p-7 w-full max-w-[570px] mx-auto lg:mx-0">
          <h2 className="font-kanit text-xl font-normal text-black mb-4">Libraries</h2>
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-6">
            <div className="w-full aspect-[145/97] bg-figma-maroon rounded"></div>
            <div className="w-full aspect-[145/97] bg-figma-maroon rounded"></div>
            <div className="w-full aspect-[145/97] bg-figma-maroon rounded"></div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-black font-kanit text-[13px] sm:text-[15px] text-center">
            <span>Private Libraries</span>
            <span>Public Libraries</span>
            <span>Community Library</span>
          </div>
        </div>

        {/* Coaching Section */}
        <div className="bg-white rounded-[20px] shadow-[0_0_10px_0_rgba(0,0,0,0.25)] p-7 w-full max-w-[570px] mx-auto lg:mx-0">
          <h2 className="font-kanit text-xl font-normal text-black mb-4">Coaching</h2>
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-6">
            <div className="w-full aspect-[145/97] bg-figma-maroon rounded"></div>
            <div className="w-full aspect-[145/97] bg-figma-maroon rounded"></div>
            <div className="w-full aspect-[145/97] bg-figma-maroon rounded"></div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-black font-kanit text-[13px] sm:text-[15px] text-center">
            <span>Academic Coaching</span>
            <span>Competitive Exam</span>
            <span>Skill Based & Career</span>
          </div>
        </div>
      </div>
    </section>
  );
}
