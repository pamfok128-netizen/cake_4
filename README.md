# 酥光菓子所 Sokwong Patisserie — 網站上線前檢查清單

## 1. 更換真實 WhatsApp 號碼
- 打開 `js/main.js`，修改最上方的 `SHOP_CONFIG.whatsappNumber`（例如 `"85265421234"`）。
- 同時可用編輯器全域搜尋 `85265420000` 及 `852-6542xxxx`，換成真實電話號碼，確保無 JS 環境下連結亦正確。

## 2. 更換自訂網址（SEO / OG / Sitemap）
- 上傳至 Vercel 並綁定自訂網域後，全域搜尋 `https://yourdomain.hk`，換成您的正式網址（例如 `https://sokwong.hk`）。
- 需更新檔案：`index.html`、`products.html`、`about.html`、`sitemap.xml`、`robots.txt`。

## 3. 啟用 GTM 與 GA4 `whatsapp_click` 事件
1. 全域搜尋 `GTM-XXXXXXX` 並替換為您的 Google Tag Manager 容器編號（3 個 HTML 檔案皆已預留 `<head>` 及 `<body>` 位置）。
2. 於 GTM 建立「自訂事件觸發條件 (Custom Event Trigger)」，事件名稱填寫：`whatsapp_click`。
3. 建立「Google Analytics: GA4 事件」代碼，事件名稱設為 `whatsapp_click`，可選擇性加入自訂參數：`button_location`、`product_name`、`product_price`。

## 4. 部署至 Vercel
- 方法一：將整個資料夾拖曳至 Vercel Dashboard 或連接 GitHub Repository（Framework Preset 選 `Other`，不需建置指令）。
- 方法二：於資料夾內執行 `npx vercel --prod`。
