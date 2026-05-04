import React from "react";

function CreativeSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#9796F0] to-[#FBC7D4] py-20">
      <div className="max-w-[1400px] mx-auto px-8 text-center">
        <h2 className="text-5xl font-bold text-white mb-4">CREATIVE</h2>
        <h3 className="text-3xl font-semibold text-white mb-6">
          Хотите удивить ваших коллег/партнеров необычными подарками?
        </h3>
        <p className="text-white text-lg max-w-2xl mx-auto mb-10">
          Выбирайте готовые подарочные наборы или укажите критерии по которым мы
          соберем для Вас уникальный бокс.
        </p>

        <div className="flex gap-6 justify-center">
          <a
            href="#"
            className="bg-white text-[#1FAB8A] hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition"
          >
            Перейти к наборам
          </a>
          <a
            href="#"
            className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full font-semibold transition"
          >
            Создать свой
          </a>
        </div>

        <div className="mt-16">
          <span className="inline-block bg-black/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm">
            Don't touch my Lunch
          </span>
        </div>
      </div>
    </section>
  );
}

export default CreativeSection;
