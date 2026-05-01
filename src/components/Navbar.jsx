import { Search, PhoneCall } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto bg-white">
      <div className="flex items-center gap-2">
        <div className="bg-[#39DB4A] p-2 rounded-lg text-white font-bold text-xl">F</div>
        <span className="text-2xl font-black tracking-tight text-[#000]">OODI</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-medium text-[#4A4A4A]">
        <a href="#" className="text-[#39DB4A]">Home</a>
        <a href="#" className="hover:text-[#39DB4A] flex items-center gap-1">Menu <span className="text-[10px]">▼</span></a>
        <a href="#" className="hover:text-[#39DB4A] flex items-center gap-1">Services <span className="text-[10px]">▼</span></a>
        <a href="#" className="hover:text-[#39DB4A]">Offers</a>
      </div>

      <div className="flex items-center gap-6">
        <Search className="w-5 h-5 cursor-pointer text-[#4A4A4A]" />
        <button className="bg-[#39DB4A] text-white px-6 py-3 rounded-full flex items-center gap-2 font-semibold hover:shadow-lg transition-all">
          <PhoneCall className="w-4 h-4" /> Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;