import React from "react";

function Banner() {
  return (
    <section className="w-full bg-gradient-to-r from-[#9796F0] to-[#FBC7D4] overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 py-16">
        <div className="max-w-[520px]">
          <h1 className="text-[42px] font-extrabold text-black leading-tight mb-6">
            СВЕЖЕЕ ДЫХАНИЕ В <br />
            КОРПОРАТИВНОЙ ЖИЗНИ
          </h1>

          <p className="text-gray-700 text-[16px] leading-relaxed mb-10">
            Ми вдосконалили процес замовлення продукції для того, щоб Ви і Ваша
            компанія сконцентрувались на основних задачах і досягали поставлених
            цілей.
          </p>

          <div className="flex gap-10">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#EACEFF] mx-auto mb-3"></div>
              <p className="text-sm font-semibold text-black">
                Высокое качество ONLY
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#EACEFF] mx-auto mb-3"></div>
              <p className="text-sm font-semibold text-black">
                Поддержка менеджера 24/7
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#EACEFF] mx-auto mb-3"></div>
              <p className="text-sm font-semibold text-black">
                Выполнение заказа в TURBO-режиме
              </p>
            </div>
          </div>
        </div>

        <div>
          <img
            src="src//image/banner.png"
            alt="banner"
            className="w-[500px] object-contain"
          />
        </div>
      </div>

      <div className="w-full h-[80px] bg-white rounded-t-[100%]"></div>
    </section>
  );
}

export default Banner;
