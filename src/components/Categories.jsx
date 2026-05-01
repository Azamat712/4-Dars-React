const categories = [
  { id: 1, title: 'Main Dish', amount: '(86 dishes)', img: '/burger.png' },
  { id: 2, title: 'Break Fast', amount: '(12 break fast)', img: '/sandwich.png' },
  { id: 3, title: 'Dessert', amount: '(48 dessert)', img: '/icecream.png' },
  { id: 4, title: 'Browse All', amount: '(255 Items)', img: '/juice.png' },
];

const Categories = () => {
  return (
    <section className="py-16 text-center max-w-7xl mx-auto px-6">
      <h5 className="text-[#FF6868] uppercase tracking-widest font-bold text-sm mb-4">Customer Favorites</h5>
      <h2 className="text-4xl font-black mb-12">Popular Categories</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {categories.map((item) => (
          <div key={item.id} className="bg-white p-8 rounded-[40px] shadow-sm hover:shadow-xl transition-shadow cursor-pointer group border border-gray-50">
            <div className="bg-[#C1F1C6] w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform">
              <img src={item.img} alt={item.title} className="w-16 h-16 object-contain" />
            </div>
            <h3 className="font-bold text-xl text-[#1E1E1E]">{item.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{item.amount}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;