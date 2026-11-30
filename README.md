# Landing page Lười

Trang giới thiệu app Lười (iPhone và Mac), dựng bằng Next.js 16 và xuất ra web tĩnh.
Phong cách liquid glass; màu, font và nội dung bám theo app (`Packages/LuoiKit/Sources/DesignKit/Tokens.swift`,
`Shared/Localizable.xcstrings`). Ảnh màn hình chụp từ app thật với dữ liệu `SharedCore/MarketingDemo.swift`.

Thư mục `web/` của repo app Lười cũng được đẩy riêng lên
[chanquocbinh/landingpage-luoi](https://github.com/chanquocbinh/landingpage-luoi) để deploy. Các đường dẫn
`Packages/…`, `Luoi/…`, `../e2e/…` dưới đây nằm ở repo app.

## Chạy

Máy này dùng pnpm (npm/npx đang hỏng).

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # xuất web tĩnh ra out/
pnpm lint
```

## Sửa nội dung

- Mọi câu chữ: `content/site.ts`. Danh mục công cụ (`tools.groups`) chép từ `Luoi/Screens/Tools/Tools.xcstrings`,
  máy chạy được lấy từ `platforms` trong `<Tên>Module.swift`; app thêm hoặc bỏ công cụ thì sửa ở đây và con số trong tiêu đề.
- Link tải: chép `.env.example` thành `.env.local` rồi điền `NEXT_PUBLIC_APPSTORE_URL`, `NEXT_PUBLIC_MAC_URL`.
  Để trống thì nút hiện "Sắp ra mắt" và không bấm được.
- `NEXT_PUBLIC_SITE_URL`: địa chỉ trang khi deploy, để ảnh chia sẻ `public/og.png` có URL tuyệt đối.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `app/globals.css` | Token màu, hệ thống kính (`.glass`, `.glass--liquid`), bố cục từng section |
| `components/glass/` | Bộ lọc SVG khúc xạ (chỉ Chromium) và vệt sáng chạy theo con trỏ |
| `components/Shot.tsx` | Ảnh chụp app thật: `<Shot>` (cả ảnh, sáng/tối theo `prefers-color-scheme`) và `<ShotCrop>` (một phần màn hình trong thẻ, có bản vẽ dự phòng khi chưa có ảnh) |
| `components/mock/` | Khung iPhone (CSS) và cửa sổ Mac quanh ảnh chụp thật ở Hero |
| `public/shots/`, `content/shots.json` | Ảnh app thật (WebP, sáng và tối) và danh sách của chúng; do `e2e/marketing-shots` tạo, đừng sửa tay |
| `components/sections/` | Các section: Hero, Core, ToolCatalog (lọc theo máy), Media, Work (clipboard, ghi cuộc họp), Connect, Money, MacTools, Widgets, Privacy (kèm câu hỏi), Close (kèm icon) |
| `public/icons/` | 9 icon app, thu nhỏ từ `Luoi/Assets.xcassets/AppIcon-*.appiconset/ios-1024.png` |

Icon trang (`app/icon.png`, `app/apple-icon.png`, `public/logo*.png`) lấy từ `AppIcon.appiconset/ios-1024.png`.
Khi đổi icon app, tạo lại bằng `sips -z <cỡ> <cỡ> <nguồn> --out <đích>`.

## Chụp lại ảnh app

Ảnh trên trang chụp từ app thật, không vẽ lại. Khi giao diện app đổi:

```bash
cd ../e2e/marketing-shots
pnpm install
pnpm shots:ios   # Simulator "Luoi Shots", tự tắt khi xong
pnpm shots:mac   # cửa sổ bản dev hiện 1–2 phút
```

Cảnh, dữ liệu demo và cách thêm ảnh: `docs/LANDING-SHOTS.md`. Connect (điều khiển Mac), đảo nổi và widget
vẫn vẽ bằng HTML.

## Deploy

Trang là web tĩnh (`output: "export"`): `pnpm build` ra thư mục `out/`. Gói nào miễn phí cũng chạy được.

**Vercel (khuyên dùng, gói Hobby miễn phí):** vào vercel.com → Add New → Project → Import repo
`landingpage-luoi`. Vercel tự nhận Next.js, không cần sửa gì; mỗi lần push lên `main` là tự deploy lại.
Environment Variables (tuỳ chọn): `NEXT_PUBLIC_SITE_URL` = địa chỉ trang (ví dụ `https://luoi.vercel.app`),
`NEXT_PUBLIC_APPSTORE_URL`, `NEXT_PUBLIC_MAC_URL`.

**Render (Static Site, miễn phí):** New → Static Site → chọn repo, rồi đặt
- Build Command: `corepack enable && pnpm install --frozen-lockfile && pnpm build`
- Publish Directory: `out`
- cùng các biến môi trường như trên.

Host tĩnh khác (Netlify, Cloudflare Pages, GitHub Pages): build như trên, đưa thư mục `out/` lên.
