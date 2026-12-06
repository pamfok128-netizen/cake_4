/**
 * 酥光菓子所 Sokwong Patisserie — 主互動腳本
 * 功能：
 * 1. 集中管理 WhatsApp 落單號碼與動態預填訊息
 * 2. 推送 GTM dataLayer 事件 (whatsapp_click) 至 GA4
 * 3. 手機版導覽列切換
 * 4. 產品頁分類篩選
 */

(function () {
  "use strict";

  // =========================================================================
  // 商店設定：正式上線前，請將 85265420000 改為您的真實 WhatsApp 號碼 (8526542xxxx)
  // =========================================================================
  const SHOP_CONFIG = {
    whatsappNumber: "85265420000",
    defaultMessage: "你好酥光菓子所，我想查詢訂購手工蛋糕。"
  };

  // 確保 window.dataLayer 已初始化，方便 GTM 讀取
  window.dataLayer = window.dataLayer || [];

  /**
   * 產生標準 wa.me 連結
   */
  function buildWhatsAppUrl(message) {
    const text = encodeURIComponent(message || SHOP_CONFIG.defaultMessage);
    return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${text}`;
  }

  /**
   * 綁定所有 WhatsApp 落單連結與 GA4 dataLayer 事件
   */
  function initWhatsAppTracking() {
    const waLinks = document.querySelectorAll(".js-whatsapp-link");

    waLinks.forEach((link) => {
      const customMessage = link.dataset.waMessage || SHOP_CONFIG.defaultMessage;
      link.setAttribute("href", buildWhatsAppUrl(customMessage));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");

      link.addEventListener("click", function () {
        const locationTag = link.dataset.waLocation || "general";
        const productName = link.dataset.productName || "";
        const productPrice = link.dataset.productPrice || "";

        window.dataLayer.push({
          event: "whatsapp_click",
          button_location: locationTag,
          product_name: productName,
          product_price: productPrice,
          page_title: document.title,
          page_path: window.location.pathname
        });
      });
    });
  }

  /**
   * 手機版漢堡選單切換
   */
  function initMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("primary-nav");

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /**
   * 產品頁分類篩選
   */
  function initProductFilter() {
    const filterButtons = document.querySelectorAll(".js-filter-btn");
    const productCards = document.querySelectorAll(".js-product-card");

    if (!filterButtons.length || !productCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        const category = btn.dataset.filter || "all";

        filterButtons.forEach((item) => item.classList.remove("is-active"));
        btn.classList.add("is-active");

        productCards.forEach((card) => {
          const cardCategory = card.dataset.category || "";
          const shouldShow = category === "all" || cardCategory === category;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppTracking();
    initMobileNav();
    initProductFilter();
  });
})();
