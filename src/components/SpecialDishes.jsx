import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const dishes = [
  { id: 1, name: 'Fattoush salad', desc: 'Description of the item', price: '24.00', rating: '4.9', img: '/salad1.png' },
  { id: 2, name: 'Vegetable salad', desc: 'Description of the item', price: '26.00', rating: '4.6', img: '/salad2.png' },
  { id: 3, name: 'Egg vegi salad', desc: 'Description of the item', price: '23.00', rating: '4.5', img: '/salad3.png' },
];

const SpecialDishes = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h5 className="text-[#FF6868] uppercase tracking-widest font-bold text-sm mb-2">Special Dishes</h5>
          <h2 className="text-4xl font-black max-w-sm">Standout Dishes From Our Menu</h2>
        </div>
        <div className="flex gap-4">
          <button className="p-4 rounded-full bg-gray-100 hover:bg-[#39DB4A] hover:text-white transition-all">
            <ChevronLeft />
          </button>
          <button className="p-4 rounded-full bg-[#39DB4A] text-white">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {dishes.map((dish) => (
          <div key={dish.id} className="relative bg-white p-6 rounded-[35px] shadow-lg group">
            <div className="absolute top-0 right-0 bg-[#39DB4A] p-3 rounded-tr-[35px] rounded-bl-[35px]">
              <Heart className="text-white fill-white w-5 h-5" />
            </div>
            <img src={dish.img} alt={dish.name} className="w-48 h-48 mx-auto mb-6 group-hover:scale-105 transition-transform" />
            <h3 className="text-xl font-bold mb-2">{dish.name}</h3>
            <p className="text-gray-500 mb-4">{dish.desc}</p>
            <div className="flex justify-between items-center">
              <p className="font-bold text-lg text-[#1E1E1E]"><span className="text-[#FF6868] text-sm">$</span>{dish.price}</p>
              <div className="flex items-center gap-1">
                <Star className="text-yellow-400 fill-yellow-400 w-4 h-4" />
                <span className="font-semibold text-gray-700">{dish.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialDishes;