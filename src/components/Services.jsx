const services = [
  { title: 'CATERING', desc: 'Delight your guests with our flavors and presentation', icon: '🥗' },
  { title: 'FAST DELIVERY', desc: 'We deliver your order promptly to your door', icon: '⏰' },
  { title: 'ONLINE ORDERING', desc: 'Explore menu & order with ease using our Online Ordering', icon: '🛒' },
  { title: 'GIFT CARDS', desc: 'Give the gift of exceptional dining with Foodi Gift Cards', icon: '🎁' },
];

const Services = () => {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16">
      <div className="md:w-1/2 space-y-8">
        <h5 className="text-[#FF6868] uppercase tracking-widest font-bold text-sm">Our Story & Services</h5>
        <h2 className="text-4xl font-black leading-tight">Our Culinary Journey And Services</h2>
        <p className="text-gray-600 leading-relaxed max-w-md">
          Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, blending culinary artistry with warm hospitality.
        </p>
        <button className="bg-[#39DB4A] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
          Explore
        </button>
      </div>

      <div className="md:w-1/2 grid grid-cols-2 gap-6">
        {services.map((s, index) => (
          <div key={index} className="bg-white p-8 rounded-[35px] shadow-md text-center hover:shadow-xl transition-all border border-gray-50">
             <div className="text-4xl mb-4 grayscale hover:grayscale-0 transition-all">{s.icon}</div>
             <h3 className="text-[#39DB4A] font-bold text-sm tracking-widest mb-2">{s.title}</h3>
             <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;