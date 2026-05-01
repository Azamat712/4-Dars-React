import { Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 py-12 max-w-7xl mx-auto overflow-hidden">
      <div className="md:w-1/2 space-y-8">
        <h1 className="text-5xl md:text-6xl font-black leading-tight text-[#000]">
          Dive into Delights <br /> Of Delectable <span className="text-[#39DB4A]">Food www</span>
        </h1>
        <p className="text-[#4A4A4A] text-lg max-w-md leading-relaxed">
          Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship
        </p>
        <div className="flex items-center gap-8">
          <button className="bg-[#39DB4A] text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-green-100 hover:scale-105 transition-transform">
            Order Now
          </button>
          <div className="flex items-center gap-3 cursor-pointer group">
            <span className="font-semibold text-[#4A4A4A]">Watch Video</span>
            <div className="p-3 bg-white shadow-lg rounded-full group-hover:bg-[#39DB4A] group-hover:text-white transition-colors">
              <Play fill="currentColor" className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <div className="md:w-1/2 relative mt-12 md:mt-0 flex justify-center">
        <div className="absolute top-10 right-0 md:right-10 bg-white shadow-xl p-3 rounded-2xl animate-bounce">
          <span className="text-red-400 text-sm font-bold italic">Hot spicy Food 🌶️</span>
        </div>
        <div className="bg-[#39DB4A] rounded-full w-[350px] h-[350px] md:w-[500px] md:h-[500px] relative overflow-hidden">
          {/* Bu yerga qiz rasmini qo'yasiz */}
          <img src="/path-to-girl-image.png" alt="Chef" className="absolute bottom-0 w-full object-cover scale-110" />
        </div>
      </div>
    </section>
  );
};

export default Hero;