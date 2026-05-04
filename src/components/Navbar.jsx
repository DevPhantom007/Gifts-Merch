import React from "react";

function Navbar() {
  return (
    <nav className="w-full bg-[#FAFBFD70] py-6">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex justify-evenly items-center">
          <ul className="flex items-center gap-8">
            <li>
              <a
                href="#"
                className="text-[#272525] text-base font-medium hover:text-white transition"
              >
                Наборы
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#272525] text-base font-medium hover:text-white transition"
              >
                Все товары
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#272525] text-base font-medium hover:text-white transition"
              >
                Пошив
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#272525] text-base font-medium hover:text-white transition"
              >
                Производство
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#272525] text-base font-medium hover:text-white transition"
              >
                Информация
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <h3 className="text-[#272525] text-xl font-bold">
              ШОППЕРЫ СО СКИДКОЙ - 25%
            </h3>
            <img
              src="https://d11jpnl4uum05e.cloudfront.net/filters:format(webp)/filters:quality(70)/fit-in/530x530/wbnew/product/file-1764016911.jpg"
              alt=""
              className="w-20 h-20 bg-transparent"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
