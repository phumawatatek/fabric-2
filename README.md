# CardingOS v8 — Carding Mill Intelligence Dashboard

Dashboard giám sát vận hành máy chải thô công nghiệp TC19i.

## Tính năng
- Tổng quan KPI realtime (hiệu suất, sản lượng, lỗi, cảnh báo)
- 10 máy TC19i + TST5 monitoring
- Nhật ký sự kiện với bộ lọc
- Quản lý 3 ca làm việc
- Xuất báo cáo Excel
- 26 điểm thiết lập cấu hình
- 76 giá trị hiện thời cấu hình
- Chuyển đổi giao diện Sáng/Tối

## Deploy lên Vercel

### Cách 1: Vercel CLI
```bash
npm install
npm run build
npx vercel --prod
```

### Cách 2: GitHub + Vercel
1. Push code lên GitHub repository
2. Vào [vercel.com](https://vercel.com) → New Project
3. Import GitHub repo
4. Framework: Vite → Deploy

### Cách 3: Kéo thả
1. `npm run build`
2. Kéo thả folder `dist/` vào [vercel.com/new](https://vercel.com/new)

## Dev
```bash
npm install
npm run dev
```

## Tech Stack
- React 18 + Vite 6
- Vanilla CSS (custom properties / dual theme)
- Sora + IBM Plex Mono fonts
