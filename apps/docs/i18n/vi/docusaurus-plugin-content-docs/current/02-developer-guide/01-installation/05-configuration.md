---
id: configuration
title: Cấu hình biến môi trường
description: Tài liệu này hướng dẫn cách cấu hình biến môi trường cho API server và web server của ABC User Feedback.
sidebar_position: 5
---

# Cấu hình biến môi trường

Tài liệu này trình bày các biến môi trường chính mà **API server** và **web server** của ABC User Feedback sử dụng, cùng cách cấu hình chúng.

---

## 1. Biến môi trường của API server

### Biến môi trường bắt buộc

| Biến môi trường              | Mô tả                                | Mặc định | Ví dụ                            |
| ---------------------------- | ------------------------------------ | -------- | -------------------------------- |
| `JWT_SECRET`                 | Khóa bí mật để ký JWT                | Không có | `jwtsecretjwtsecretjwtsecret`    |
| `MYSQL_PRIMARY_URL`          | URL kết nối MySQL                    | Không có | `mysql://user:pass@host:3306/db` |
| `ACCESS_TOKEN_EXPIRED_TIME`  | Thời gian hiệu lực của access token  | `10m`    | `10m`, `30s`, `1h`               |
| `REFRESH_TOKEN_EXPIRED_TIME` | Thời gian hiệu lực của refresh token | `1h`     | `1h`, `7d`                       |

> JWT secret nên là một chuỗi đủ phức tạp và an toàn.

⚠️ **Lưu ý bảo mật**:

- `JWT_SECRET` nên dài ít nhất 32 ký tự và phức tạp
- Không bao giờ dùng giá trị mặc định trong môi trường production
- Không đưa tệp biến môi trường (`.env`) vào hệ thống quản lý phiên bản
- Quản lý thông tin nhạy cảm bằng biến môi trường hoặc hệ thống quản lý secret

---

### Biến môi trường tùy chọn

| Biến môi trường        | Mô tả                                                    | Mặc định                | Ví dụ                       |
| ---------------------- | -------------------------------------------------------- | ----------------------- | --------------------------- |
| `APP_PORT`             | Cổng của API server                                      | `4000`                  | `4000`                      |
| `APP_ADDRESS`          | Địa chỉ lắng nghe                                        | `0.0.0.0`               | `127.0.0.1`                 |
| `ADMIN_WEB_URL`        | URL trang web quản trị                                   | `http://localhost:3000` | `https://admin.company.com` |
| `BASE_URL`             | URL công khai của API server dùng trong tài liệu Swagger | Không có                | `https://api.example.com`   |
| `MYSQL_SECONDARY_URLS` | URL của các DB phụ (mảng JSON)                           | Không có                | `["mysql://..."]`           |
| `AUTO_MIGRATION`       | Tự động chạy migration khi ứng dụng khởi động            | `true`                  | `false`                     |
| `MASTER_API_KEY`       | API key có toàn quyền (tùy chọn)                         | Không có                | `abc123xyz`                 |
| `NODE_OPTIONS`         | Tùy chọn khi chạy Node                                   | Không có                | `--max_old_space_size=4096` |

---

### Cài đặt SMTP (xác thực email)

| Biến môi trường          | Mô tả                                | Ví dụ                          |
| ------------------------ | ------------------------------------ | ------------------------------ |
| `SMTP_HOST`              | Địa chỉ SMTP server                  | `smtp.gmail.com`               |
| `SMTP_PORT`              | Cổng (thường là 587 hoặc 465)        | `587`                          |
| `SMTP_USERNAME`          | Tên người dùng đăng nhập             | `user@example.com`             |
| `SMTP_PASSWORD`          | Mật khẩu đăng nhập hoặc token        | `app-password`                 |
| `SMTP_SENDER`            | Địa chỉ người gửi                    | `noreply@company.com`          |
| `SMTP_BASE_URL`          | URL gốc cho các liên kết trong email | `https://feedback.company.com` |
| `SMTP_TLS`               | Có sử dụng TLS hay không             | `true`                         |
| `SMTP_CIPHER_SPEC`       | Đặc tả mã hóa                        | `TLSv1.2`                      |
| `SMTP_OPPORTUNISTIC_TLS` | Có hỗ trợ STARTTLS hay không         | `true`                         |

📎 Để biết chi tiết, hãy tham khảo [Hướng dẫn tích hợp SMTP](./04-smtp-configuration.md).

---

## 2. Cài đặt OpenSearch (tùy chọn)

| Biến môi trường       | Mô tả                       | Ví dụ                   |
| --------------------- | --------------------------- | ----------------------- |
| `OPENSEARCH_USE`      | Có bật OpenSearch hay không | `true`                  |
| `OPENSEARCH_NODE`     | URL của node OpenSearch     | `http://localhost:9200` |
| `OPENSEARCH_USERNAME` | ID xác thực                 | `admin`                 |
| `OPENSEARCH_PASSWORD` | Mật khẩu xác thực           | `admin123`              |

> OpenSearch được dùng để cải thiện tốc độ tìm kiếm và các tính năng AI.

---

## 3. Cài đặt tự động xóa phản hồi

| Biến môi trường                      | Mô tả                         | Mặc định / Điều kiện          |
| ------------------------------------ | ----------------------------- | ----------------------------- |
| `AUTO_FEEDBACK_DELETION_ENABLED`     | Bật tính năng xóa phản hồi cũ | `false`                       |
| `AUTO_FEEDBACK_DELETION_PERIOD_DAYS` | Số ngày làm tiêu chí xóa      | `365` (bắt buộc nếu được bật) |

---

## 4. Cài đặt xuất log của API (tùy chọn)

Ngoài log console tiêu chuẩn, API có thể xuất log ứng dụng qua OpenTelemetry.

<!-- markdownlint-disable MD060 -->

| Biến môi trường                    | Mô tả                                                              | Mặc định | Ví dụ                                                      |
| ---------------------------------- | ------------------------------------------------------------------ | -------- | ---------------------------------------------------------- |
| `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT` | Endpoint log OTLP HTTP mà transport OpenTelemetry của pino sử dụng | Không có | `http://localhost:4319/v1/logs`                            |
| `OTEL_RESOURCE_ATTRIBUTES`         | Thuộc tính tài nguyên OpenTelemetry cho log được xuất              | Không có | `service.name=abc-user-feedback-api,service.version=1.1.1` |

<!-- markdownlint-enable MD060 -->

> Khi đặt `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT`, API vẫn ghi log dễ đọc ra console, đồng thời gửi cùng log đó đến endpoint OTLP HTTP đã cấu hình.
> Nếu đặt thêm `OTEL_RESOURCE_ATTRIBUTES`, bạn có thể gắn metadata tài nguyên OpenTelemetry tiêu chuẩn như `service.name` và `service.version` bằng các cặp `key=value` cách nhau bằng dấu phẩy.
> Hãy dùng các giá trị ví dụ trong `apps/api/.env.example` làm cơ sở khi cấu hình môi trường phát triển cục bộ.

### Quy trình kiểm tra cục bộ

- Khởi động bộ thử nghiệm OTEL cục bộ từ thư mục gốc của repository:

```bash
docker compose -f docker/docker-compose.otel-test.yml up -d
```

- Đặt các biến sau trong `apps/api/.env` dựa trên ví dụ trong `apps/api/.env.example`:

```env
OTEL_EXPORTER_OTLP_LOGS_ENDPOINT=http://localhost:4319/v1/logs
OTEL_RESOURCE_ATTRIBUTES=service.name=abc-user-feedback-api,service.version=1.1.1
```

> API không tự phân tích giá trị này. `pino-opentelemetry-transport` và OpenTelemetry SDK trực tiếp sử dụng các biến môi trường OTEL tiêu chuẩn này.

- Khởi động API server và gửi các yêu cầu có tạo log.
  - Vector sẽ nhận log OTLP trên cổng `4319` và in các bản ghi log đã chuyển đổi ra console.
  - OpenSearch có thể truy cập qua cổng `9201` của máy chủ.
  - OpenSearch Dashboards có thể truy cập tại [http://localhost:5602](http://localhost:5602), nơi bạn có thể xem các index `logs-*` do bộ thử nghiệm cục bộ tạo ra.

> Bộ thử nghiệm cục bộ sử dụng OTLP HTTP trên cổng `4319`, OpenSearch trên cổng `9201` và OpenSearch Dashboards trên cổng `5602`, như định nghĩa trong `docker/docker-compose.otel-test.yml`.

---

## 5. Biến môi trường của web server

### Biến môi trường bắt buộc

| Biến môi trường            | Mô tả                                | Ví dụ                   |
| -------------------------- | ------------------------------------ | ----------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Địa chỉ API server mà client sử dụng | `http://localhost:4000` |

### Biến môi trường tùy chọn

| Biến môi trường | Mô tả             | Mặc định | Ví dụ  |
| --------------- | ----------------- | -------- | ------ |
| `PORT`          | Cổng của frontend | `3000`   | `3000` |

---

## 6. Cách cấu hình

### Ví dụ Docker Compose

```yaml
services:
  api:
    image: line/abc-user-feedback-api
    environment:
      - JWT_SECRET=changeme
      - MYSQL_PRIMARY_URL=mysql://user:pass@mysql:3306/userfeedback
      - SMTP_HOST=smtp.sendgrid.net
      - SMTP_USERNAME=apikey
      - SMTP_PASSWORD=your-sendgrid-key
```

### Ví dụ tệp .env

```env
# apps/api/.env
JWT_SECRET=changemechangemechangeme
MYSQL_PRIMARY_URL=mysql://root:pass@localhost:3306/db
ACCESS_TOKEN_EXPIRED_TIME=10m
REFRESH_TOKEN_EXPIRED_TIME=1h
SMTP_HOST=smtp.example.com
SMTP_SENDER=noreply@example.com
# BASE_URL=https://api.example.com  # Đặt khi chạy sau reverse proxy

# apps/web/.env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

---

## 7. Hướng dẫn xử lý sự cố

<!-- markdownlint-disable MD060 -->

| Vấn đề                            | Nguyên nhân và cách khắc phục                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Không nhận biến môi trường        | Kiểm tra vị trí tệp `.env` hoặc khởi động lại container                                                          |
| Kết nối DB thất bại               | Kiểm tra định dạng `MYSQL_PRIMARY_URL` hoặc thông tin kết nối                                                    |
| Lỗi SMTP                          | Kiểm tra lại cài đặt cổng/TLS hoặc thông tin xác thực                                                            |
| Lỗi OpenSearch                    | Kiểm tra URL của node hoặc thông tin xác thực người dùng                                                         |
| Xuất log OTEL không hoạt động     | Kiểm tra `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT` đã được đặt chưa, xác nhận URL endpoint và đảm bảo bộ OTEL đang chạy |
| Lỗi JWT token                     | Kiểm tra độ dài và độ phức tạp của `JWT_SECRET`                                                                  |
| Kiểm tra biến môi trường thất bại | Kiểm tra biến bắt buộc bị thiếu hoặc lỗi kiểu dữ liệu                                                            |
| Xung đột cổng                     | Kiểm tra cài đặt `APP_PORT`, `PORT`                                                                              |

<!-- markdownlint-enable MD060 -->

---

## Tài liệu liên quan

- [Hướng dẫn cài đặt bằng Docker](./docker-hub-images)
- [Hướng dẫn tích hợp SMTP](./smtp-configuration)
- [Hướng dẫn bắt đầu sử dụng](/vi/user-guide/getting-started)
