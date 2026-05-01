const Testimonials = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-1/2 relative">
        <div className="bg-[#39DB4A] w-[300px] h-[350px] md:w-[400px] md:h-[450px] rounded-t-full rounded-br-full overflow-hidden">
           <img src="/chef-image.png" alt="Chef" className="w-full h-full object-cover" />
        </div>
        <div className="absolute -bottom-5 right-5 bg-white shadow-xl px-4 py-2 rounded-full font-bold text-sm">
          Our Best Chef 😋
        </div>
      </div>

      <div className="md:w-1/2 space-y-6">
        <h5 className="text-[#FF6868] uppercase tracking-widest font-bold text-sm">Testimonials</h5>
        <h2 className="text-4xl font-black">What Our Customers Say About Us</h2>
        <blockquote className="text-gray-600 italic text-lg leading-relaxed">
          "I had the pleasure of dining at Foodi last night, and I'm still raving about the experience! The attention to detail in presentation and service was impeccable."
        </blockquote>
        
        <div className="flex items-center gap-4">
          <div className="flex -space-x-4">
            {[1, 2, 3].map(i => (
              <img key={i} src={`/user${i}.png`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="User" />
            ))}
          </div>
          <div>
            <h4 className="font-bold text-gray-800">Customer Feedback</h4>
            <div className="flex items-center gap-1">
               <span className="text-yellow-400">★</span>
               <span className="font-bold">4.9</span>
               <span className="text-gray-400 text-sm">(18.6k Reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;