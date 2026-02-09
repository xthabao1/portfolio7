# Portfolio Website - Personal Introduction Page

Trang web giới thiệu bản thân với phong cách hắc ám, quỷ dị, có khả năng chỉnh sửa nội dung cho admin.

## Tính năng chính

### 1. **Giao diện**
- Phong cách hắc ám với màu đen và tím
- Bố cục 2 phần: phần bên trái (thông tin cá nhân) và phần bên phải (nội dung chính)
- Animation chuyên nghiệp
- Modal chào mừng hiển thị 2 giây khi vào trang
- Font Roboto

### 2. **Phân quyền**
- **Khách**: Chỉ xem nội dung
- **Admin**: Có thể chỉnh sửa tất cả nội dung
- Mật khẩu admin mặc định: `admin123`

### 3. **Phần bên trái (Left Panel)**
- Ảnh đại diện (admin có thể thay đổi)
- Tên
- Giới thiệu ngắn
- 4 ô thông tin: Email, Phone, Birthday, Address

### 4. **Phần bên phải (Right Panel)**
- **Tab About**: Giới thiệu chi tiết về bản thân
- **Tab Resume**: Timeline các mốc quan trọng (có thể thêm ảnh)
- **Tab Contact**: Form liên hệ gửi đến email xthavan@gmail.com

### 5. **Database**
- Sử dụng Claude's Persistent Storage API
- Lưu trữ tất cả dữ liệu (profile, about, resume, contact intro)
- Dữ liệu được chia sẻ giữa các thiết bị

## Cài đặt

### Yêu cầu
- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. **Cài đặt dependencies**
```bash
npm install
```

2. **Cấu hình email (tùy chọn)**
Mở file `server.js` và chỉnh sửa phần email configuration:
```javascript
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com', // Thay bằng email của bạn
        pass: 'your-password' // Thay bằng mật khẩu hoặc app password
    }
});
```

Lưu ý: Đối với Gmail, bạn cần:
- Bật "Less secure app access" hoặc sử dụng App Password
- Tham khảo: https://support.google.com/accounts/answer/185833

3. **Chạy server**
```bash
npm start
```

Hoặc để development với auto-reload:
```bash
npm run dev
```

4. **Truy cập website**
Mở trình duyệt và truy cập: `http://localhost:3000`

## Sử dụng

### Đăng nhập Admin
1. Click nút "Admin" ở góc trên bên phải
2. Nhập mật khẩu: `admin123`
3. Click "Login"

### Chỉnh sửa nội dung (Admin)

**Profile Section:**
- Click vào avatar để thay đổi ảnh
- Click vào bất kỳ text nào để chỉnh sửa
- Click "Save Changes" để lưu

**About Section:**
- Click vào nội dung để chỉnh sửa
- Click "Save" để lưu

**Resume Section:**
- Click "Add Item" để thêm mục mới
- Điền thông tin: Title, Date, Description
- Upload ảnh (tùy chọn)
- Click "Save"
- Để chỉnh sửa: Click "Edit" trên mục cần sửa
- Để xóa: Click "Edit" rồi click "Delete"

**Contact Section:**
- Click vào phần giới thiệu để chỉnh sửa
- Click "Save" để lưu

**Chỉnh sửa các text trên giao diện:**
- Admin có thể click vào bất kỳ text nào (tab names, labels, button text) để chỉnh sửa
- Thay đổi được tự động lưu

### Gửi tin nhắn (Visitor)
1. Chuyển đến tab "Contact"
2. Điền form: Full Name, Email Address, Your Message
3. Click "Send Message"
4. Email client sẽ được mở với nội dung đã điền sẵn

## Cấu trúc file

```
portfolio-website/
│
├── index.html          # Trang HTML chính
├── styles.css          # File CSS với dark purple theme
├── script.js           # JavaScript frontend logic
├── server.js           # Node.js backend server
├── package.json        # Dependencies
├── database.json       # Database file (tự động tạo)
└── README.md          # File này
```

## API Endpoints (Backend)

- `GET /api/data` - Lấy tất cả dữ liệu
- `POST /api/profile` - Cập nhật profile
- `POST /api/about` - Cập nhật about section
- `POST /api/contact-intro` - Cập nhật contact intro
- `GET /api/resume` - Lấy resume items
- `POST /api/resume` - Thêm/cập nhật resume item
- `DELETE /api/resume/:id` - Xóa resume item
- `POST /api/ui-texts` - Cập nhật UI texts
- `POST /api/contact` - Gửi contact email
- `POST /api/admin/login` - Admin authentication

## Storage System

Website sử dụng Claude's Persistent Storage API:
- Tất cả dữ liệu được lưu với `shared: true` để có thể truy cập từ các thiết bị khác
- Keys sử dụng:
  - `profile` - Thông tin cá nhân
  - `about` - Nội dung About
  - `contactIntro` - Nội dung Contact intro
  - `resume:{id}` - Các resume items
  - `uiTexts` - Các text trên giao diện

## Bảo mật

⚠️ **Lưu ý quan trọng về bảo mật:**

1. **Mật khẩu admin**: Mật khẩu mặc định là `admin123`. Hãy đổi mật khẩu này trong production!
2. **Email credentials**: Không commit email và password vào Git
3. **HTTPS**: Sử dụng HTTPS trong production
4. **Authentication**: Implement proper authentication system cho production

## Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa CSS variables trong `styles.css`:
```css
:root {
    --primary-bg: #0a0a0a;
    --secondary-bg: #1a1a2e;
    --accent-purple: #6a0dad;
    --accent-purple-light: #8b2cbb;
    --accent-purple-dark: #4b0082;
}
```

### Thay đổi email nhận
Chỉnh sửa trong `script.js`:
```javascript
const mailtoLink = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
```

## Hỗ trợ trình duyệt

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

**Lỗi: Cannot read database**
- Đảm bảo server đã được khởi động
- Kiểm tra quyền ghi file trong thư mục

**Email không gửi được**
- Kiểm tra cấu hình email trong `server.js`
- Đảm bảo đã bật "Less secure app access" cho Gmail
- Hoặc sử dụng App Password

**Dữ liệu không lưu**
- Kiểm tra console log để xem lỗi
- Đảm bảo storage API đang hoạt động

## License

MIT License

## Tác giả

Tạo bởi Claude AI
