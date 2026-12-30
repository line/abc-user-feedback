---
id: smtp-configuration
title: Hướng dẫn tích hợp SMTP server
description: Tài liệu này hướng dẫn cách tích hợp với SMTP server bên ngoài để gửi email xác thực trong môi trường production.
sidebar_position: 4
---

# Hướng dẫn tích hợp SMTP server

Trong môi trường production, thay vì dùng máy chủ thử nghiệm cục bộ như `smtp4dev`,  
bạn cần kết nối với **SMTP server bên ngoài (Gmail, SendGrid, SMTP của công ty, v.v.)**  
để gửi đúng các email xác thực (đăng ký, đặt lại mật khẩu, v.v.).

Tài liệu này hướng dẫn cấu hình biến môi trường để tích hợp SMTP server, kèm các ví dụ tích hợp chính.

---

## 1. Biến môi trường liên quan đến SMTP

Thiết lập các biến môi trường sau trong dịch vụ `api` hoặc tệp `.env`:

> **Lưu ý**: Với SMTP server không yêu cầu xác thực, có thể bỏ qua `SMTP_USERNAME` và `SMTP_PASSWORD`.

| Biến môi trường          | Mô tả                                                     | Bắt buộc |
| ------------------------ | --------------------------------------------------------- | -------- |
| `SMTP_HOST`              | Địa chỉ SMTP server (ví dụ: smtp.gmail.com)               | Bắt buộc |
| `SMTP_PORT`              | Số cổng (thường là 587, 465, v.v.)                        | Bắt buộc |
| `SMTP_SENDER`            | Địa chỉ email người gửi (ví dụ: `noreply@yourdomain.com`) | Bắt buộc |
| `SMTP_USERNAME`          | Tên người dùng xác thực SMTP (ID tài khoản)               | Tùy chọn |
| `SMTP_PASSWORD`          | Mật khẩu xác thực SMTP hoặc API key                       | Tùy chọn |
| `SMTP_TLS`               | Có sử dụng TLS hay không (`true` hoặc `false`)            | Tùy chọn |
| `SMTP_CIPHER_SPEC`       | Thuật toán mã hóa TLS (mặc định: `TLSv1.2`)               | Tùy chọn |
| `SMTP_OPPORTUNISTIC_TLS` | Có sử dụng STARTTLS hay không (`true` hoặc `false`)       | Tùy chọn |

> **Quan trọng**: Mã nguồn thực tế sử dụng `SMTP_USERNAME` và `SMTP_PASSWORD`. `SMTP_TLS=true` chủ yếu dùng cho cổng 465, còn `false` chủ yếu dùng cho cổng 587.

---

## 2. Ví dụ với môi trường Docker

```yaml
api:
  image: line/abc-user-feedback-api
  environment:
    - SMTP_HOST=smtp.gmail.com
    - SMTP_PORT=587
    - SMTP_USERNAME=your-email@gmail.com
    - SMTP_PASSWORD=your-email-app-password
    - SMTP_SENDER=noreply@yourdomain.com
    - SMTP_TLS=false
    - SMTP_OPPORTUNISTIC_TLS=true
```

Hoặc bạn có thể quản lý riêng bằng tệp `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-email-app-password
SMTP_SENDER=noreply@yourdomain.com
SMTP_TLS=false
SMTP_OPPORTUNISTIC_TLS=true
```

---

## 3. Ví dụ tích hợp SMTP

### ✅ Tích hợp Gmail SMTP (để thử nghiệm cá nhân)

- `SMTP_HOST`: `smtp.gmail.com`
- `SMTP_PORT`: `587`
- `SMTP_USERNAME`: Địa chỉ Gmail (ví dụ: `abc@gmail.com`)
- `SMTP_PASSWORD`: **Mật khẩu ứng dụng** (cho phép ứng dụng kém an toàn → không khuyến nghị)
- `SMTP_TLS`: `false`
- `SMTP_OPPORTUNISTIC_TLS`: `true`

> Nếu tài khoản Gmail đã bật **xác thực hai yếu tố**, bạn phải tạo [mật khẩu ứng dụng](https://myaccount.google.com/apppasswords).

---

### ✅ Tích hợp SendGrid (khuyến nghị)

- `SMTP_HOST`: `smtp.sendgrid.net`
- `SMTP_PORT`: `587`
- `SMTP_USERNAME`: `apikey`
- `SMTP_PASSWORD`: API key thực tế của SendGrid
- `SMTP_SENDER`: Địa chỉ người gửi đã được xác minh
- `SMTP_TLS`: `false`
- `SMTP_OPPORTUNISTIC_TLS`: `true`

---

## 4. Cách thử nghiệm

### 4.1 Thử gửi email

1. **Thử xác minh email**:

   - Tạo tài khoản quản trị viên hoặc người dùng
   - Xác nhận mã xác minh email được gửi

2. **Thử đặt lại mật khẩu**:

   - Yêu cầu đặt lại mật khẩu
   - Xác nhận nhận được email chứa liên kết đặt lại

3. **Thử mời người dùng**:
   - Quản trị viên mời người dùng mới
   - Xác nhận email mời được gửi

### 4.2 Kiểm tra log

Nếu gửi email thất bại, kiểm tra log chi tiết bằng lệnh sau:

```bash
# Môi trường Docker Compose
docker compose logs api

# Kiểm tra log trong khoảng thời gian cụ thể
docker compose logs --since=10m api

# Theo dõi log theo thời gian thực
docker compose logs -f api
```

Nếu xảy ra lỗi SMTP, thông báo chi tiết sẽ hiển thị trong log.

---

## 5. Xử lý sự cố

| Loại vấn đề                         | Nguyên nhân hoặc cách khắc phục                |
| ----------------------------------- | ---------------------------------------------- |
| Lỗi xác thực (`535`)                | Kiểm tra lại `SMTP_USERNAME` / `SMTP_PASSWORD` |
| Kết nối bị từ chối (`ECONNREFUSED`) | Tường lửa hoặc cài đặt cổng không đúng         |
| Email không đến                     | `SMTP_SENDER` chưa được xác minh               |
| Lỗi TLS (`ETLS`)                    | Cài đặt `SMTP_TLS` không đúng                  |
| STARTTLS thất bại                   | Kiểm tra cài đặt `SMTP_OPPORTUNISTIC_TLS`      |

---

## 6. Các mẫu email liên quan đến SMTP

Hiện tại, email được gửi trong các trường hợp sau:

- **Xác minh email**: Gửi mã xác minh khi quản trị viên/người dùng đăng ký
- **Đặt lại mật khẩu**: Gửi liên kết khi có yêu cầu đặt lại mật khẩu
- **Mời người dùng**: Gửi email mời khi quản trị viên mời người dùng

Nội dung email dựa trên **mẫu Handlebars** và gồm các thông tin sau:

- Người gửi: `"User feedback" <SMTP_SENDER>`
- URL gốc: Sử dụng giá trị biến môi trường `ADMIN_WEB_URL`
- Vị trí mẫu: `src/configs/modules/mailer-config/templates/`

---

## Tài liệu liên quan

- [Hướng dẫn cài đặt từ Docker Hub](./docker-hub-images)
- [Cấu hình biến môi trường](./configuration)
- [Hướng dẫn bắt đầu sử dụng](/vi/user-guide/getting-started)
