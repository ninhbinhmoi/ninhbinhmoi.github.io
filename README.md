# Ninh Bình Mới — Mã nguồn website (bản demo học thuật)

Đây là mã nguồn đầy đủ của trang web prototype "Ninh Bình — Discover, Live, Grow",
dùng cho đồ án học thuật về xây dựng thương hiệu địa phương (place branding) cho
tỉnh Ninh Bình mới (sáp nhập từ Ninh Bình, Nam Định, Hà Nam, có hiệu lực 1/7/2025).

## Đây KHÔNG phải sản phẩm/website thật

Toàn bộ dữ liệu liên hệ (email, số điện thoại, tên miền "ninhbinhmoi.vn" hiển thị
trong footer), nút đặt chỗ/đặt vé (gắn nhãn "demo"), và một số nội dung khác là
**dữ liệu minh hoạ** phục vụ mục đích trình bày đồ án — không đại diện cho tỉnh
Ninh Bình, không phải trang chính thức, không kết nối dịch vụ thật nào.

## Công nghệ

Trang thuần tĩnh (static), không cần build, không cần Node/npm:
- HTML/CSS/JavaScript thuần (vanilla), không framework.
- Toàn bộ nội dung đa ngôn ngữ (VI/EN/ZH) nằm trong `js/i18n.js`.
- Dữ liệu các điểm đến/nhà hàng/chỗ ở/sự kiện nằm trong `js/data.js`.
- Định tuyến theo hash (`#experience`, `#live`, `#work-invest`, `#stories`...), xử
  lý trong `js/app.js`.
- Font chữ tải qua Google Fonts CDN (xem thẻ `<link>` trong `index.html`): Be
  Vietnam Pro (nội dung), Fraunces (tiêu đề — thay thế cho font "DFVN TAN –
  Marjorie" vốn là font thương mại trả phí, không thể nhúng tự do).

## Cách tự host

Vì là trang tĩnh, bạn có thể host ở bất kỳ dịch vụ static hosting nào, ví dụ:

- **Netlify / Vercel / Cloudflare Pages**: kéo-thả thư mục này vào, không cần cấu
  hình build (build command để trống, publish directory là thư mục gốc).
- **GitHub Pages**: đẩy nội dung thư mục lên một repo rồi bật Pages.
- **Máy chủ riêng (VPS/Nginx/Apache)**: copy toàn bộ thư mục vào thư mục gốc web
  (ví dụ `/var/www/ninhbinhmoi`), trỏ domain `ninhbinhmoi.vn` về server qua bản
  ghi DNS (A/CNAME), không cần cấu hình đặc biệt ngoài việc phục vụ file tĩnh.

Sau khi host, trang sẽ hoạt động y hệt như bản xem trước — chỉ khác là địa chỉ
truy cập sẽ là tên miền thật bạn đã đăng ký, thay vì link `claude.ai/artifact/...`.

## Cấu trúc thư mục

```
index.html              Trang gốc (nạp CSS/JS, khai báo font)
css/site.css            Toàn bộ style + design tokens (màu, font, spacing) trong :root
js/app.js               Render các trang, định tuyến, component
js/i18n.js              Nội dung văn bản 3 ngôn ngữ (VI/EN/ZH)
js/data.js              Dữ liệu điểm đến, nhà hàng, chỗ ở, sự kiện, câu chuyện...
js/heritage.js          Dữ liệu lộ trình "Dấu chân di sản"
js/journeys.js          Logic lộ trình gợi ý
js/icons.js             Bộ icon SVG dùng chung
js/assets.js            Danh sách/metadata ảnh + nguồn trích dẫn (PHOTO_CREDITS)
assets/photos/          Toàn bộ ảnh (ảnh thật có giấy phép CC từ Wikimedia Commons
                         cho các địa danh có thật, ảnh minh hoạ từ Pexels cho các
                         mục chung chung — xem đầy đủ nguồn/giấy phép trong footer
                         của trang hoặc trong js/assets.js)
assets/badge.svg, emblem.svg   Logo/huy hiệu tỉnh (tự thiết kế cho đồ án)
```

## Lưu ý về bản quyền ảnh

Một số ảnh trong `assets/photos/` lấy từ Wikimedia Commons (giấy phép CC BY/CC
BY-SA — yêu cầu ghi công tác giả khi sử dụng lại) và Pexels (giấy phép Pexels,
miễn phí sử dụng, không bắt buộc ghi công nhưng nên giữ). Thông tin ghi công đầy
đủ đã có sẵn ở footer trang web và trong mảng `PHOTO_CREDITS` (`js/assets.js`).
Nếu dùng cho mục đích khác ngoài đồ án học thuật này, nên kiểm tra lại điều khoản
giấy phép của từng ảnh trước khi sử dụng.
