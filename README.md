# Website Phòng khám Vân Hà

Mã nguồn website phongkhamvanha.com (trang tĩnh, chạy trên GitHub Pages).

## Khối chia sẻ và theo dõi fanpage

Mỗi bài viết có khối `<aside class="shr" id="chia-se">` đặt trước khối `rcta`, một nút "Chia sẻ" ở dòng tác giả và một nút ở thanh dưới trên điện thoại. Phần xử lý nằm chung trong `chia-se.js`. Bài mới cần chép đủ các phần này từ một bài có sẵn và sửa địa chỉ bài trong link `sharer.php?u=`.

## Ảnh hiện ra khi chia sẻ link

Mỗi bài có ảnh riêng 1200x630 trong `img/chia-se/` (tên bài, ảnh và tên bác sĩ biên soạn, logo), khai báo ở thẻ `og:image`. Bài trong `benh-ly/` có tên ảnh bắt đầu bằng `bl-`. Đổi tên bài hoặc người biên soạn thì cần vẽ lại ảnh. Muốn quay về ảnh chung thì trỏ `og:image` về `img/og.jpg`.
