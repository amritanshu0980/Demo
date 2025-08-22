const TestimonialCard = ({ name }: { name: string }) => (
  <div className="bg-white rounded-[10px] shadow-[0_0_10px_0_rgba(0,0,0,0.25)] p-4 w-[370px] h-[246px]">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-[60px] h-[60px] rounded-full bg-gray-300"></div>
      <h3 className="font-kanit text-xl font-light text-black">{name}</h3>
    </div>
    
    <p className="font-kanit text-[15px] font-light text-black leading-relaxed">
      I had a fantastic experience! The team was professional, timely, and exceeded my expectations. 
      Everything was handled with great attention to detail. I'd highly recommend them to anyone 
      looking for quality service and reliability.
    </p>
  </div>
);

export default function TestimonialsSection() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="font-kanit text-[30px] font-normal text-black mb-4">
          What People Are Saying
        </h2>
        <p className="font-kanit text-xl font-light text-black mb-16 max-w-4xl mx-auto">
          Thousands of students, parents, and business owners trust us—here's what they have to say.
        </p>
        
        <div className="flex justify-center gap-12 flex-wrap">
          <TestimonialCard name="Ajay Verma" />
          <TestimonialCard name="Ajay Verma" />
          <TestimonialCard name="Ajay Verma" />
        </div>
      </div>
    </section>
  );
}
