import React from "react";

function PopularProducts() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <h2 className="text-[#272525] text-4xl font-bold text-center mb-4">
          Самое популярное
        </h2>
        <p className="text-center text-gray-500 mb-12">
          товары, которые наиболее часто заказывают наши клиенты
        </p>

        <div className="bg-[#FAFBFD] rounded-3xl overflow-hidden shadow-lg max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 bg-gradient-to-br from-[#E8E6F0] to-[#D1D0DA] flex items-center justify-center p-8">
              <div className="w-full h-64 bg-white/30 rounded-2xl flex items-center justify-center text-gray-500">
                🛍️ Product Image
              </div>
            </div>

            <div className="md:w-1/2 p-8">
              <h3 className="text-2xl font-bold text-[#272525] mb-4">
                СОТТО ТОТЕ МОК
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim
                ad minim veniam, quis nostrud exercitation ullamco laboris nisi
                ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur.
              </p>

              <div className="border-t border-gray-200 pt-4 mt-2">
                <p className="text-[#1FAB8A] font-semibold mb-3">Шопперы</p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <button className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-full text-sm font-medium transition">
                      Снопки
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-full text-sm font-medium transition">
                      Продукты покупки
                    </button>
                  </div>
                  <button className="bg-[#1FAB8A] hover:bg-[#198f6e] text-white px-6 py-2 rounded-full text-sm font-medium transition">
                    В корзину
                  </button>
                </div>

                <p className="text-2xl font-bold text-[#272525] mt-4">
                  375 грн
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PopularProducts;
