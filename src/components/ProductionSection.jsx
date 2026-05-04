import React from "react";

function ProductionSection() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="bg-[#FAFBFD] rounded-3xl p-10 shadow-md">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-[#9796F0]/20 to-[#FBC7D4]/20 rounded-2xl h-64 flex items-center justify-center">
                🧵 Production Icon
              </div>
            </div>
            <div className="md:w-1/2">
              <p className="text-gray-700 text-lg leading-relaxed">
                Помимо готовой продукции высокого качества, мы можем для Вас
                произвести одежду, аксессуры, вкусности и другое под заказ.
                <br />
                <br />
                Благодаря личному производству мы изготавливаем большие партии в
                короткие сроки, а так же у Вас всегда есть возможность
                кастомизировать изделия.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductionSection;
