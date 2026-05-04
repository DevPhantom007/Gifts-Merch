import React from "react";

function Footer() {
  return (
    <footer className="w-full bg-[#1a1a2e] text-white pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-12">
          <h3 className="text-gray-400 text-sm mb-6">С нами сотрудничают</h3>
          <div className="flex justify-center gap-12 text-2xl font-bold tracking-wider">
            <span>ATLAS WEEKEND</span>
            <span>CRAZYBOX</span>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-10">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-4">GIFTS & MERCH</h2>
              <p className="text-gray-400 text-sm max-w-sm">
                Свежее дыхание в корпоративной жизни и жизни корпоративной
                дыхание свежее
              </p>
            </div>

            <div className="flex-1">
              <p className="text-gray-300 mb-2">+380 630 130 103</p>
              <p className="text-gray-400 text-sm mb-4">example@gmail.com</p>
              <div className="flex gap-4">
                <span className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-sm">
                  f
                </span>
                <span className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-sm">
                  in
                </span>
                <span className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-sm">
                  tw
                </span>
                <span className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-sm">
                  in
                </span>
              </div>
            </div>

            <div className="flex-1">
              <h4 className="font-semibold mb-3">Категории</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Пошив</li>
                <li>Все товары</li>
                <li>Наборы</li>
                <li>Производство</li>
              </ul>
            </div>

            {/* Information */}
            <div className="flex-1">
              <h4 className="font-semibold mb-3">Информация</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>О нас</li>
                <li>ЧаВо</li>
                <li>Контакты</li>
              </ul>
            </div>

            <div className="flex-1">
              <h4 className="font-semibold mb-3">Связаться с менеджером</h4>
              <p className="text-sm text-gray-400 mb-3">
                Есть вопрос на который не нашли ответ? Оставьте контакт и наш
                менеджер свяжется с вами.
              </p>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>📞</span> Номер телефона
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-sm">
          © 2022. All rights reserved. Политика конфиденциальности
        </div>
      </div>
    </footer>
  );
}

export default Footer;
