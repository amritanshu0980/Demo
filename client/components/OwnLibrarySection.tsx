export default function OwnLibrarySection() {
  return (
    <div className="w-[385px] h-[385px] bg-yellow-400 rounded-[10px] relative overflow-hidden">
      <div className="p-6 text-center relative z-10 flex flex-col items-center h-full pt-12">
        <h2 className="font-kanit text-[28px] font-bold text-black mb-1 leading-tight">
          Own a Library?
        </h2>
        <p className="font-kanit text-[16px] font-normal text-black mb-16">
          Get Discovered by Thousands of Students!
        </p>
        <p className="font-kanit text-[28px] font-medium text-white mb-10 leading-tight">
          Register Your Library Now
        </p>
        
        <button className="bg-white text-yellow-500 font-kanit text-[18px] font-medium px-12 py-3 rounded-[6px] hover:bg-gray-100 transition-colors">
          Register Now
        </button>
      </div>
      
      {/* Bottom city skyline - exact match to Image 2 */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 385 110" className="w-full h-auto">
          <g fill="white">
            {/* Far left buildings */}
            <rect x="0" y="75" width="12" height="35"/>
            <rect x="12" y="70" width="8" height="40"/>
            <rect x="20" y="75" width="10" height="35"/>
            <rect x="30" y="70" width="12" height="40"/>
            
            {/* Left castle-like structure */}
            <rect x="42" y="65" width="35" height="45"/>
            <rect x="44" y="60" width="6" height="50"/>
            <rect x="52" y="60" width="6" height="50"/>
            <rect x="60" y="60" width="6" height="50"/>
            <rect x="68" y="60" width="6" height="50"/>
            <rect x="77" y="65" width="20" height="45"/>
            
            {/* Left mosque with tall minarets */}
            <rect x="97" y="35" width="6" height="75"/>
            <rect x="105" y="35" width="6" height="75"/>
            <rect x="111" y="55" width="25" height="55"/>
            <rect x="116" y="50" width="15" height="5"/>
            <rect x="119" y="45" width="9" height="5"/>
            
            {/* Center main mosque structure */}
            <rect x="136" y="30" width="8" height="80"/>
            <rect x="146" y="30" width="8" height="80"/>
            <rect x="154" y="50" width="35" height="60"/>
            <circle cx="171.5" cy="50" r="15"/>
            <rect x="164" y="35" width="15" height="15"/>
            <rect x="167" y="30" width="9" height="5"/>
            
            {/* Right mosque dome */}
            <rect x="189" y="50" width="30" height="60"/>
            <circle cx="204" cy="50" r="12"/>
            <rect x="198" y="38" width="12" height="12"/>
            <rect x="201" y="33" width="6" height="5"/>
            
            {/* Right side tall buildings */}
            <rect x="219" y="45" width="20" height="65"/>
            <rect x="221" y="40" width="4" height="70"/>
            <rect x="227" y="40" width="4" height="70"/>
            <rect x="233" y="40" width="4" height="70"/>
            
            {/* Far right buildings */}
            <rect x="239" y="55" width="25" height="55"/>
            <rect x="264" y="65" width="15" height="45"/>
            <rect x="279" y="70" width="12" height="40"/>
            <rect x="291" y="75" width="10" height="35"/>
            <rect x="301" y="70" width="8" height="40"/>
            <rect x="309" y="75" width="12" height="35"/>
            <rect x="321" y="80" width="8" height="30"/>
            <rect x="329" y="75" width="10" height="35"/>
            <rect x="339" y="80" width="8" height="30"/>
            <rect x="347" y="85" width="6" height="25"/>
            <rect x="353" y="80" width="8" height="30"/>
            <rect x="361" y="85" width="6" height="25"/>
            <rect x="367" y="80" width="8" height="30"/>
            <rect x="375" y="85" width="10" height="25"/>
            
            {/* Small architectural details */}
            <rect x="125" y="30" width="6" height="80"/>
            <rect x="181" y="30" width="6" height="80"/>
            
            {/* Yellow door/entrance in center mosque */}
            <rect x="166" y="85" width="11" height="25" fill="#FFD700"/>
          </g>
        </svg>
      </div>
    </div>
  );
}