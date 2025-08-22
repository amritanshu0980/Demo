const cities = [
  {
    name: "Uttar Pradesh",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/72538da0d94f8e13e6e8dbaa5a2efc9ffb9dd428?width=350"
  },
  {
    name: "Delhi",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/c1f026ff9f6ef8c0c9de4b0ea40cdf4ba95bcec6?width=350"
  },
  {
    name: "Bengaluru",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ade7e57783ee8fa0ba2d2644715bd6e3cbd63c61?width=350"
  },
  {
    name: "Rajasthan",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/95791e907a860f08abaf3ba0099c72771d042fce?width=350"
  },
  {
    name: "Mumbai",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/8f7201ec57f441ba4cab5337834765bc9da6828a?width=350"
  },
  {
    name: "Pune",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/adfb63e9a0775f09f9bef3c8dd9c79d993492b61?width=350"
  }
];

export default function CitiesSection() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-kanit text-[30px] font-normal text-black text-center mb-12">
          Explore Top Cities
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {cities.map((city, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-[175px] h-[170px] rounded-[10px] overflow-hidden mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                <img 
                  src={city.image} 
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-kanit text-xl font-normal text-black group-hover:text-figma-blue transition-colors">
                {city.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
