"use client";
import { useState, useEffect } from "react";
import styles from "./SubscribeBanner.module.css";

// === УПРАВЛЕНИЕ БАННЕРОМ ===
const SHOW_BANNER = true; // поставь false, чтобы выключить для всех
const CHANNEL_URL = "https://t.me/твой_канал"; // твоя ссылка на канал
const BANNER_TEXT = "Подпишись на канал по-братски";
const BUTTON_TEXT = "Подписаться";
const DISMISS_KEY = "editcore_sub_banner_closed"; // ключ в localStorage
// ==========================

export default function SubscribeBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!SHOW_BANNER) return;
    const isClosed = localStorage.getItem(DISMISS_KEY);
    if (!isClosed) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem(DISMISS_KEY, "true");
  };

  if (!isVisible) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <span className={styles.text}>{BANNER_TEXT}</span>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btn}
        >
          {BUTTON_TEXT}
        </a>
      </div>
      <button
        onClick={handleClose}
        className={styles.closeBtn}
        aria-label="Закрыть"
      >
        ✕
      </button>
    </div>
  );
}
