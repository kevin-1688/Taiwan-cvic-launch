# 政見觀測站

全台 22 縣市首長的政見與政策追蹤。初始資料涵蓋 2026–2030 屆次的政見，以及前一屆的新北市中和案件。每項案件附查證時間軸與來源。

## 前端

首頁、縣市總覽、政見與政策、每日查證及查證方法各有獨立網址。子頁內容位於 `pages/`，建置時沿用首頁的導覽與頁尾。平台會從 Supabase 讀取公開資料，離線時可瀏覽建檔快照。

```sh
node scripts/build.mjs
python3 -m http.server 8000 --directory dist
```

Vercel 會執行相同的建置指令，發布 `dist/`。

## 資料庫

`supabase/schema.sql` 建立觀測站資料表和唯讀介面。`supabase/seed.sql` 可將 31 個案件與 44 筆查證紀錄匯入新資料庫。平台的每日查證排程會把核實的資料寫入 Supabase。
