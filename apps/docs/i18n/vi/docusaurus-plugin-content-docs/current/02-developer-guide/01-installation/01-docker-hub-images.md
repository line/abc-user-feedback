---
id: docker-hub-images
title: Cài đặt bằng image trên Docker Hub
description: Tài liệu này hướng dẫn cách cài đặt nhanh hệ thống bằng các image chính thức của ABC User Feedback trên Docker Hub.
sidebar_position: 1
---

# Cài đặt bằng image trên Docker Hub

ABC User Feedback cung cấp các Docker image chính thức.  
Tài liệu này hướng dẫn cách thiết lập nhanh hệ thống trên máy cục bộ bằng Docker Compose, gồm **giao diện web, API server, cơ sở dữ liệu, SMTP server**, v.v.

---

## 1. Điều kiện cần có

| Mục            | Mô tả                                                                          |
| -------------- | ------------------------------------------------------------------------------ |
| Docker         | 20.10 trở lên                                                                  |
| Docker Compose | Khuyến nghị v2 trở lên                                                         |
| Cổng sử dụng   | `3000`, `4000`, `13306`, `5080`, `25` (phải chưa được sử dụng trên máy cục bộ) |

---

## 2. Các Docker image

| Tên dịch vụ              | Mô tả                                                       | Tên Docker image                      |
| ------------------------ | ----------------------------------------------------------- | ------------------------------------- |
| Web (giao diện quản trị) | Giao diện web frontend (Next.js)                            | `line/abc-user-feedback-web`          |
| API (backend)            | Máy chủ backend (NestJS)                                    | `line/abc-user-feedback-api`          |
| MySQL                    | Cơ sở dữ liệu                                               | `mysql:8.0`                           |
| SMTP4Dev                 | Máy chủ email để thử nghiệm cục bộ                          | `rnwood/smtp4dev:v3`                  |
| (Tùy chọn) OpenSearch    | Dùng cho tìm kiếm và nâng cao độ chính xác của phân tích AI | `opensearchproject/opensearch:2.16.0` |

---

## 3. Ví dụ `docker-compose.yml`

```yaml
name: abc-user-feedback
services:
  web:
    image: line/abc-user-feedback-web:latest
    environment:
      - NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
    ports:
      - 3000:3000
    depends_on:
      - api
    restart: unless-stopped

  api:
    image: line/abc-user-feedback-api:latest
    environment:
      - JWT_SECRET=jwtsecretjwtsecretjwtsecret
      - MYSQL_PRIMARY_URL=mysql://userfeedback:userfeedback@mysql:3306/userfeedback
      - SMTP_HOST=smtp4dev
      - SMTP_PORT=25
      - SMTP_SENDER=user@feedback.com
      # Bỏ chú thích các dòng dưới nếu sử dụng OpenSearch
      # - OPENSEARCH_USE=true
      # - OPENSEARCH_NODE=http://opensearch-node:9200
    ports:
      - 4000:4000
    depends_on:
      - mysql
    restart: unless-stopped

  mysql:
    image: mysql:8.0
    command:
      [
        "--default-authentication-plugin=mysql_native_password",
        "--collation-server=utf8mb4_bin",
      ]
    environment:
      MYSQL_ROOT_PASSWORD: userfeedback
      MYSQL_DATABASE: userfeedback
      MYSQL_USER: userfeedback
      MYSQL_PASSWORD: userfeedback
      TZ: UTC
    ports:
      - 13306:3306
    volumes:
      - mysql:/var/lib/mysql
    restart: unless-stopped

  smtp4dev:
    image: rnwood/smtp4dev:v3
    ports:
      - 5080:80
      - 25:25
      - 143:143
    volumes:
      - smtp4dev:/smtp4dev
    restart: unless-stopped

  # Bỏ chú thích phần dưới nếu muốn sử dụng OpenSearch
  # opensearch-node:
  #   image: opensearchproject/opensearch:2.16.0
  #   restart: unless-stopped
  #   environment:
  #     - cluster.name=opensearch-cluster
  #     - node.name=opensearch-node
  #     - discovery.type=single-node
  #     - bootstrap.memory_lock=true
  #     - 'OPENSEARCH_JAVA_OPTS=-Xms512m -Xmx512m'
  #     - plugins.security.disabled=true
  #     - OPENSEARCH_INITIAL_ADMIN_PASSWORD=UserFeedback123!@#
  #   ulimits:
  #     memlock:
  #       soft: -1
  #       hard: -1
  #     nofile:
  #       soft: 65536
  #       hard: 65536
  #   volumes:
  #     - opensearch:/usr/share/opensearch/data
  #   ports:
  #     - 9200:9200
  #     - 9600:9600

volumes:
  mysql:
  smtp4dev:
  # opensearch:
```

---

## 4. Các bước thực hiện

### 4.1 Tải và chạy Docker image

```bash
# Chạy mọi dịch vụ ở chế độ nền bằng Docker Compose
docker compose up -d
```

### 4.2 Kiểm tra trạng thái

```bash
# Kiểm tra mọi container có chạy bình thường không
docker compose ps
```

### 4.3 Kiểm tra truy cập dịch vụ

- **Ứng dụng web**: [http://localhost:3000](http://localhost:3000)
- **API server**: [http://localhost:4000](http://localhost:4000)
- **Trang thử nghiệm SMTP**: [http://localhost:5080](http://localhost:5080)
- **Cơ sở dữ liệu MySQL**: `localhost:13306` (người dùng: `userfeedback`, mật khẩu: `userfeedback`)

---

## 5. Cấu hình SMTP

Mặc định, cấu hình này cho phép bạn thử nghiệm email qua `smtp4dev`.

- **Giao diện web**: [http://localhost:5080](http://localhost:5080)
- **Cổng SMTP**: `25`
- **Cổng IMAP**: `143`

### Cách thử nghiệm SMTP

1. Đăng ký người dùng hoặc dùng chức năng mời người dùng trong ứng dụng web
2. Kiểm tra email đã gửi tại [http://localhost:5080](http://localhost:5080)
3. Kiểm tra nội dung email và tệp đính kèm

> **Quan trọng**: Trong môi trường production thực tế, bạn phải tích hợp với SMTP server bên ngoài (ví dụ: Gmail, SendGrid, SMTP của công ty, v.v.).

## 6. Kiểm tra cài đặt

### 6.1 Kiểm tra truy cập ứng dụng web

Truy cập `http://localhost:3000` bằng trình duyệt và xác nhận:

- Màn hình tạo tenant hiển thị bình thường
- Trang tải hoàn tất
- Không có lỗi JavaScript (kiểm tra trong công cụ dành cho nhà phát triển của trình duyệt)

### 6.2 Kiểm tra trạng thái API server

```bash
# Kiểm tra tình trạng API server
curl http://localhost:4000/api/health
```

Kết quả mong đợi:

```json
{
  "status": "ok",
  "info": {
    "database": {
      "status": "up"
    }
  }
}
```

### 6.3 Kiểm tra kết nối cơ sở dữ liệu

```bash
# Truy cập trực tiếp container MySQL để kiểm tra cơ sở dữ liệu
docker compose exec mysql mysql -u userfeedback -puserfeedback -e "SHOW DATABASES;"

# Kiểm tra các bảng đã được tạo
docker compose exec mysql mysql -u userfeedback -puserfeedback -e "USE userfeedback; SHOW TABLES;"
```

### 6.4 Kiểm tra log

```bash
# Kiểm tra log của mọi dịch vụ
docker compose logs

# Chỉ kiểm tra log của một dịch vụ cụ thể
docker compose logs api
docker compose logs web
docker compose logs mysql
```

---

## 7. Lưu ý khi sử dụng OpenSearch

OpenSearch là thành phần tùy chọn giúp cải thiện khả năng tìm kiếm và độ chính xác của phân tích AI.

### 7.1 Cách bật OpenSearch

1. Bỏ chú thích các biến môi trường trong dịch vụ `api` của `docker-compose.yml`:

```yaml
- OPENSEARCH_USE=true
- OPENSEARCH_NODE=http://opensearch-node:9200
```

2. Bỏ chú thích dịch vụ `opensearch-node`
3. Bỏ chú thích `opensearch:` trong mục `volumes:`
4. Đảm bảo cổng `9200`, `9600` chưa được sử dụng trên máy cục bộ

### 7.2 Yêu cầu bộ nhớ

> **Cảnh báo**: OpenSearch cần ít nhất 2GB bộ nhớ. Nếu không đủ bộ nhớ, container có thể tự động dừng.

### 7.3 Kiểm tra trạng thái OpenSearch

```bash
# Kiểm tra trạng thái cluster OpenSearch
curl http://localhost:9200/_cluster/health

# Kiểm tra thông tin node OpenSearch
curl http://localhost:9200/_nodes

# Kiểm tra các index
curl http://localhost:9200/_cat/indices
```

### 7.4 Tắt OpenSearch

Nếu không sử dụng OpenSearch, hãy chú thích dịch vụ và các biến môi trường tương ứng trong `docker-compose.yml`.

---

## 8. Xử lý sự cố

### 8.1 Xung đột cổng

**Triệu chứng**: Lỗi gán cổng khi chạy `docker compose up`

**Cách khắc phục**:

```bash
# Kiểm tra các cổng đang sử dụng
lsof -i :3000  # Cổng web
lsof -i :4000  # Cổng API
lsof -i :13306 # Cổng MySQL
lsof -i :5080  # Cổng SMTP

# Dừng tiến trình đang chiếm các cổng đó rồi khởi động lại
docker compose down
docker compose up -d
```

### 8.2 Container không khởi động được

**Triệu chứng**: Một số container không khởi động được hoặc liên tục khởi động lại

**Cách khắc phục**:

```bash
# Kiểm tra trạng thái container
docker compose ps

# Kiểm tra log của container bị lỗi
docker compose logs [service-name]

# Dừng và xóa mọi container
docker compose down

# Xóa cả volume (cảnh báo: mất dữ liệu)
docker compose down -v

# Khởi động lại
docker compose up -d
```

### 8.3 Lỗi kết nối cơ sở dữ liệu

**Triệu chứng**: API server không kết nối được với MySQL

**Cách khắc phục**:

```bash
# Chờ container MySQL khởi động hoàn toàn
docker compose logs mysql

# Thử kết nối trực tiếp đến container MySQL
docker compose exec mysql mysql -u userfeedback -puserfeedback -e "SELECT 1;"

# Khởi động lại dịch vụ API
docker compose restart api
```

### 8.4 Không tải được image

**Triệu chứng**: Không thể tải Docker image

**Cách khắc phục**:

```bash
# Kiểm tra đăng nhập Docker Hub
docker login

# Tải image thủ công
docker pull line/abc-user-feedback-web:latest
docker pull line/abc-user-feedback-api:latest

# Kiểm tra kết nối mạng
ping hub.docker.com
```

### 8.5 Thiếu bộ nhớ

**Triệu chứng**: Container OpenSearch tự động dừng

**Cách khắc phục**:

```bash
# Kiểm tra bộ nhớ hệ thống
free -h

# Kiểm tra bộ nhớ Docker đang sử dụng
docker stats

# Tắt OpenSearch (chú thích lại trong docker-compose.yml)
# Hoặc tăng bộ nhớ được cấp phát
```

---

## 9. Liên kết tham khảo

- [ABC User Feedback Web - Docker Hub](https://hub.docker.com/r/line/abc-user-feedback-web)
- [ABC User Feedback API - Docker Hub](https://hub.docker.com/r/line/abc-user-feedback-api)
- [smtp4dev - Docker Hub](https://hub.docker.com/r/rnwood/smtp4dev)
- [OpenSearch - Docker Hub](https://hub.docker.com/r/opensearchproject/opensearch)

---

## Tài liệu liên quan

- [Hướng dẫn thiết lập ban đầu](/vi/user-guide/getting-started)
