import React from "react";

function CustomOrderSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#9796F0] to-[#FBC7D4] py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            У вас своя УНИКАЛЬНАЯ идея по разработке мерча?
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Изготовим мерч по вашему дизайну. Расскажем лайфхаки и ознакомим с
            технологией производства, предоставим образцы материалов.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-2xl p-8 shadow-xl">
          <p className="text-gray-600 text-sm mb-6 text-center">
            Введите свои контактные данные, и наш менеджер свяжется с Вами в
            течении 1 часа
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Ваше Имя"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1FAB8A] transition"
            />
            <input
              type="email"
              placeholder="Ваша электронная почта"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1FAB8A] transition"
            />
            <input
              type="tel"
              placeholder="Ваш номер телефона"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1FAB8A] transition"
            />
            <button
              type="submit"
              className="w-full bg-[#1FAB8A] hover:bg-[#198f6e] text-white py-3 rounded-xl font-semibold transition"
            >
              Заказать
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default CustomOrderSection;
