"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// === УПРАВЛЕНИЕ БАННЕРОМ ===
const SHOW_BANNER = true; // поставь false, чтобы выключить для всех
const CHANNEL_URL = "https://t.me/omnium_w"; // вставь ссылку на свой канал
const DISMISS_KEY = "editcore_sub_banner_close3"; // поменяй название (напр. _v2), чтобы показать снова тем, кто закрыл
const BANNER_AUTO_HIDE_MS = 40_000; // через сколько мс баннер сам уйдёт (10 сек)
// ==========================

function checkIsNewYear(now = new Date()) {
  const month = now.getMonth(); // 0 = Январь, 11 = Декабрь
  const day = now.getDate();

  return (month === 11 && day >= 15) || (month === 0 && day <= 10);
}

export default function Header() {
  const [openModal, setOpenModal] = useState(false);
  const [isNewYear, setIsNewYear] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsNewYear(checkIsNewYear());
  }, []);

  useEffect(() => {
    if (!SHOW_BANNER) return;
    const isClosed = localStorage.getItem(DISMISS_KEY);
    if (!isClosed) {
      setShowBanner(true);
    }
  }, []);

  useEffect(() => {
    if (!showBanner) return;

    const timerId = setTimeout(() => {
      setShowBanner(false);
    }, BANNER_AUTO_HIDE_MS);

    return () => clearTimeout(timerId);
  }, [showBanner]);

  //   useEffect(() => {
  //   // Временно для теста: проверяем, как выглядит 25 декабря
  //   setIsNewYear(checkIsNewYear(new Date("2026-12-25")));
  // }, []);

  const handleLinkClick = () => {
    setOpenModal(false);
  };

  const handleCloseBanner = () => {
    setShowBanner(false);
    localStorage.setItem(DISMISS_KEY, "true");
  };

  return (
    <>
      {showBanner && (
        <div className="sub_banner">
          <div className="sub_banner_content">
            <span>Подпишись на канал по-братски</span>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sub_banner_btn"
            >
              Подписаться
            </a>
          </div>
          <button
            type="button"
            className="sub_banner_close"
            onClick={handleCloseBanner}
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>
      )}

      <header className="header">
        <div className="left_header">
          <Link
            href="/"
            className={`logo_header ${isNewYear ? "new_year" : ""}`}
          >
            {isNewYear && (
              <img
                src="/santa-hat.png"
                alt="Новогодняя шапка"
                className="santa_hat"
              />
            )}
            EditCore
          </Link>
        </div>

        <div className="right_header">
          {/* Десктопное меню */}
          <ul className={`header_list ${isNewYear ? "new_year" : ""}`}>
            <li>
              <Link href="/" className={`lnk_1 ${pathname === "/" ? "active" : ""}`}>
                home
              </Link>
            </li>
            <li>
              <Link href="/editor" className={`lnk_1 ${pathname === "/editor" ? "active" : ""}`}>
                editor
              </Link>
            </li>
            <li>
              <Link href="/contact" className={`lnk_1 ${pathname === "/contact" ? "active" : ""}`}>
                contact
              </Link>
            </li>
            <li>
              <Link href="/gallery" className={`lnk_1 ${pathname === "/gallery" ? "active" : ""}`}>
                gallery
              </Link>
            </li>
            <li>
              <Link href="/about" className={`lnk_1 ${pathname === "/about" ? "active" : ""}`}>
                about
              </Link>
            </li>
          </ul>
          <div className="hdr_menu">
            {/* Мобильное меню */}
            <ul className={`header_lis ${openModal ? "active" : ""}`}>
              <li>
                <Link href="/" className={`lnk_2 ${pathname === "/" ? "active" : ""}`} onClick={handleLinkClick}>
                  home
                </Link>
              </li>
              <li>
                <Link href="/editor" className={`lnk_2 ${pathname === "/editor" ? "active" : ""}`} onClick={handleLinkClick}>
                  editor
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`lnk_2 ${pathname === "/contact" ? "active" : ""}`} onClick={handleLinkClick}>
                  contact
                </Link>
              </li>
              <li>
                <Link href="/gallery" className={`lnk_2 ${pathname === "/gallery" ? "active" : ""}`} onClick={handleLinkClick}>
                  gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className={`lnk_2 ${pathname === "/about" ? "active" : ""}`} onClick={handleLinkClick}>
                  about
                </Link>
              </li>
              <li className="close" onClick={() => setOpenModal(false)}>
                close
              </li>
            </ul>

            {/* Кнопка бургера */}
            <button
              type="button"
              className={`menu ${openModal ? "open" : ""}`}
              onClick={() => setOpenModal((prev) => !prev)}
            >
              <div className="m_itm"></div>
              <div className="m_itm"></div>
              <div className="m_itm"></div>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
