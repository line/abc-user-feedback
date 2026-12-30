---
sidebar_position: 2
title: 'Sử dụng công cụ CLI'
description: 'Tài liệu này hướng dẫn cách cài đặt và quản lý hệ thống nhanh chóng, dễ dàng bằng công cụ CLI của ABC User Feedback.'
---

# Sử dụng công cụ CLI

ABC User Feedback CLI (`auf-cli`) là công cụ dòng lệnh giúp đơn giản hóa việc cài đặt, chạy và quản lý hệ thống. Chỉ cần có Node.js và Docker, bạn có thể chạy ngay bằng `npx` mà không cần cài thêm thư viện phụ thuộc hay clone repository.

## Tính năng chính

- Tự động thiết lập hạ tầng cần thiết (MySQL, SMTP, OpenSearch)
- Đơn giản hóa cấu hình biến môi trường
- Tự động khởi động/dừng API server và web server
- Dọn dẹp dữ liệu volume
- Tạo tệp Docker Compose động

## Các Docker image sử dụng

- `line/abc-user-feedback-web:latest` - Web frontend
- `line/abc-user-feedback-api:latest` - API backend
- `mysql:8.0` - Cơ sở dữ liệu
- `rnwood/smtp4dev:v3` - SMTP server để thử nghiệm
- `opensearchproject/opensearch:2.16.0` - Công cụ tìm kiếm (tùy chọn)

## Điều kiện cần có

Trước khi sử dụng công cụ CLI, bạn cần đáp ứng các yêu cầu sau:

- [Node.js v22 trở lên](https://nodejs.org/en/download/)
- [Docker](https://docs.docker.com/desktop/)

## Các lệnh cơ bản

### Khởi tạo

Để thiết lập hạ tầng cần cho ABC User Feedback, chạy lệnh sau:

```bash
npx auf-cli init
```

Lệnh này thực hiện các việc sau:

1. Tạo tệp `config.toml` để cấu hình biến môi trường
2. Thiết lập hạ tầng cần thiết theo kiến trúc (ARM/AMD)

Sau khi khởi tạo xong, tệp `config.toml` được tạo trong thư mục hiện tại. Bạn có thể sửa tệp này để điều chỉnh biến môi trường khi cần.

### Khởi động máy chủ

Để khởi động API server và web server, chạy lệnh sau:

```bash
npx auf-cli start
```

Lệnh này thực hiện các việc sau:

1. Đọc biến môi trường từ tệp `config.toml`
2. Tạo tệp Docker Compose và khởi động các dịch vụ
3. Khởi động container của API server, web server và hạ tầng cần thiết (MySQL, SMTP, OpenSearch)

Sau khi máy chủ khởi động thành công, bạn có thể truy cập giao diện web của ABC User Feedback tại `http://localhost:3000` (hoặc URL đã cấu hình) bằng trình duyệt. CLI hiển thị các URL sau:

- URL giao diện web
- URL của API
- Chuỗi kết nối MySQL
- URL của OpenSearch (nếu được bật)
- Giao diện web SMTP (khi sử dụng smtp4dev)

### Dừng máy chủ

Để dừng API server và web server, chạy lệnh sau:

```bash
npx auf-cli stop
```

Lệnh này dừng các container API server, web server và hạ tầng đang chạy. Toàn bộ dữ liệu lưu trong volume được giữ nguyên.

### Dọn dẹp volume

Để dọn dẹp các Docker volume được tạo khi khởi động, chạy lệnh sau:

```bash
npx auf-cli clean
```

Lệnh này dừng mọi container và xóa Docker volume của MySQL, SMTP, OpenSearch, v.v.

**Cảnh báo**: Thao tác này xóa toàn bộ dữ liệu, vì vậy hãy sao lưu nếu cần.

Bạn cũng có thể dọn dẹp các Docker image không sử dụng bằng tùy chọn `--images`:

```bash
npx auf-cli clean --images
```

## Tệp cấu hình (config.toml)

Khi chạy lệnh `init`, tệp `config.toml` được tạo trong thư mục hiện tại. Tệp này dùng để cấu hình biến môi trường cho ABC User Feedback.

Dưới đây là ví dụ tệp `config.toml`:

```toml
[web]
port = 3000
# api_base_url = "http://localhost:4000"

[api]
port = 4000
jwt_secret = "jwtsecretjwtsecretjwtsecretjwtsecretjwtsecretjwtsecret"

# master_api_key = "MASTER_KEY"
# access_token_expired_time = "10m"
# refresh_token_expired_time = "1h"

# [api.auto_feedback_deletion]
# enabled = true
# period_days = 365

# [api.smtp]
# host = "smtp4dev" # SMTP_HOST
# port = 25 # SMTP_PORT
# sender = "user@feedback.com"
# username=
# password=
# tls=
# cipher_spec=
# opportunitic_tls=

# [api.opensearch]
# enabled = true

[mysql]
port = 13306
```

Bạn có thể sửa tệp này để điều chỉnh biến môi trường khi cần. Để biết chi tiết về biến môi trường, hãy tham khảo tài liệu [Cấu hình biến môi trường](./05-configuration.md).

## Sử dụng nâng cao

### Thay đổi cổng

Mặc định, web server dùng cổng 3000 và API server dùng cổng 4000. Để thay đổi, sửa các cài đặt sau trong tệp `config.toml`:

```toml
[web]
port = 8000  # Thay đổi cổng web server
api_base_url = "http://localhost:8080"  # Cũng phải thay đổi URL của API

[api]
port = 8080  # Thay đổi cổng API server

[mysql]
port = 13307  # Thay đổi cổng MySQL nếu cần
```

### Bật OpenSearch

Để bật OpenSearch cho các tính năng tìm kiếm nâng cao:

```toml
[api.opensearch]
enabled = true
```

**Lưu ý**:

- OpenSearch cần ít nhất 2GB bộ nhớ khả dụng
- Có thể truy cập container OpenSearch tại `http://localhost:9200`
- Kiểm tra trạng thái OpenSearch: `http://localhost:9200/_cluster/health`

### Cài đặt SMTP

Với môi trường phát triển, nên dùng cài đặt `smtp4dev` mặc định:

```toml
[api.smtp]
host = "smtp4dev"
port = 25
sender = "dev@feedback.local"
```

Có thể truy cập giao diện web của smtp4dev tại `http://localhost:5080` để kiểm tra email đã gửi.

## Xử lý sự cố

### Các vấn đề thường gặp

1. **Lỗi liên quan đến Docker**:

   - Kiểm tra Docker có đang chạy không: `docker --version`
   - Kiểm tra quyền Docker: `docker ps`
   - Xác nhận Docker Desktop đã được cài đặt đúng và đang chạy

2. **Xung đột cổng**:

   - Kiểm tra cổng đang sử dụng: `lsof -i :PORT` (macOS/Linux) hoặc `netstat -ano | findstr :PORT` (Windows)
   - Thay đổi cài đặt cổng trong `config.toml`
   - Các cổng thường bị xung đột: 3000, 4000, 13306, 9200, 5080

3. **Dịch vụ không khởi động được**:

   - Kiểm tra log của container: `docker compose logs SERVICE_NAME`
   - Xác nhận có Docker image: `docker images`
   - Kiểm tra tài nguyên hệ thống có đủ không (bộ nhớ, dung lượng đĩa)

4. **Vấn đề kết nối cơ sở dữ liệu**:
   - Kiểm tra trạng thái container MySQL: `docker compose ps mysql`
   - Kiểm tra log MySQL: `docker compose logs mysql`
   - Thử kết nối: `docker compose exec mysql mysql -u userfeedback -p`

### Mẹo gỡ lỗi

1. **Kiểm tra log của container**:

   ```bash
   # Log của mọi container
   docker compose logs

   # Log của dịch vụ cụ thể
   docker compose logs api
   docker compose logs web
   docker compose logs mysql
   ```

2. **Kiểm tra trạng thái dịch vụ**:

   ```bash
   # Kiểm tra trạng thái API
   curl http://localhost:4000/api/health

   # Kiểm tra trạng thái OpenSearch (nếu được bật)
   curl http://localhost:9200/_cluster/health
   ```

3. **Truy cập trực tiếp cơ sở dữ liệu**:

   ```bash
   # Kết nối đến MySQL
   docker compose exec mysql mysql -u userfeedback -p userfeedback
   ```

## Giới hạn

Công cụ CLI được thiết kế cho môi trường phát triển và thử nghiệm. Khi triển khai production, hãy cân nhắc:

1. **Bảo mật**:

   - Dùng biến môi trường thay cho tệp cấu hình với dữ liệu nhạy cảm
   - Quản lý secret đúng cách
   - Sử dụng JWT secret đủ mạnh cho production
   - Bật mã hóa HTTPS/TLS

2. **Khả năng mở rộng và tính sẵn sàng**:

   - Dùng công cụ điều phối như Kubernetes hoặc Docker Swarm
   - Triển khai cân bằng tải và tự động mở rộng
   - Thiết lập giám sát và cảnh báo phù hợp
   - Sử dụng dịch vụ cơ sở dữ liệu được quản lý (RDS, Cloud SQL, v.v.)

3. **Quản lý dữ liệu**:
   - Triển khai chiến lược sao lưu tự động
   - Sử dụng volume lưu trữ lâu dài và sao lưu phù hợp
   - Cân nhắc chính sách lưu giữ dữ liệu
   - Theo dõi dung lượng đĩa và hiệu năng

## Bước tiếp theo

Để biết chi tiết các tùy chọn cấu hình API server và web server, hãy tham khảo tài liệu [Cấu hình biến môi trường](./05-configuration.md).
