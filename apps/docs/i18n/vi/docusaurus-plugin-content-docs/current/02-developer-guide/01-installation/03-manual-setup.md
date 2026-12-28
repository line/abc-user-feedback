---
sidebar_position: 3
title: 'Cài đặt thủ công'
description: 'Hướng dẫn cài đặt thủ công để build và chạy ABC User Feedback trực tiếp từ mã nguồn'
---

# Cài đặt thủ công

Tài liệu này hướng dẫn cách cài đặt và cấu hình thủ công ABC User Feedback. Cách này hữu ích khi bạn muốn build và chạy ứng dụng trực tiếp từ mã nguồn.

## Điều kiện cần có

Trước khi cài đặt thủ công, bạn cần đáp ứng các yêu cầu sau:

- [Node.js v22.19.0 trở lên](https://nodejs.org/en/download/)
- [pnpm v10.15.0 trở lên](https://pnpm.io/installation) (trình quản lý gói)
- [Git](https://git-scm.com/downloads)
- [MySQL 8.0](https://www.mysql.com/downloads/)
- SMTP server
- (Tùy chọn) [OpenSearch 2.16](https://opensearch.org/)

## Tải mã nguồn

Trước tiên, clone mã nguồn ABC User Feedback từ repository trên GitHub:

```bash
git clone https://github.com/line/abc-user-feedback.git
cd abc-user-feedback
```

## Thiết lập hạ tầng

ABC User Feedback cần cơ sở dữ liệu MySQL, SMTP server và tùy chọn OpenSearch. Có nhiều cách để thiết lập các thành phần hạ tầng này.

### Thiết lập hạ tầng bằng Docker

Cách đơn giản nhất là thiết lập hạ tầng cần thiết bằng Docker Compose:

```bash
docker-compose -f docker/docker-compose.infra.yml up -d
```

### Sử dụng hạ tầng hiện có

Nếu đã có MySQL, OpenSearch hoặc SMTP server, bạn có thể cấu hình thông tin kết nối bằng biến môi trường ở bước sau.

## Cài đặt thư viện phụ thuộc

ABC User Feedback sử dụng cấu trúc monorepo được quản lý bằng TurboRepo. Để cài đặt thư viện phụ thuộc cho mọi package:

```bash
pnpm install
```

Sau khi cài đặt, build toàn bộ package:

```bash
pnpm build
```

## Cấu hình biến môi trường

### Biến môi trường của API server

Tạo tệp `.env` trong thư mục `apps/api` và cấu hình theo `.env.example`:

```env
# Biến môi trường bắt buộc
JWT_SECRET=DEV

MYSQL_PRIMARY_URL=mysql://userfeedback:userfeedback@localhost:13306/userfeedback # bắt buộc

ACCESS_TOKEN_EXPIRED_TIME=10m # mặc định: 10m
REFRESH_TOKEN_EXPIRED_TIME=1h # mặc định: 1h

# Biến môi trường tùy chọn

# APP_PORT=4000 # mặc định: 4000
# APP_ADDRESS=0.0.0.0 # mặc định: 0.0.0.0

# MYSQL_SECONDARY_URLS= ["mysql://userfeedback:userfeedback@localhost:13306/userfeedback"] # tùy chọn

SMTP_HOST=localhost # bắt buộc
SMTP_PORT=25 # bắt buộc
SMTP_SENDER=user@feedback.com # bắt buộc
# SMTP_USERNAME= # tùy chọn
# SMTP_PASSWORD= # tùy chọn
# SMTP_TLS= # mặc định: false
# SMTP_CIPHER_SPEC= # mặc định: TLSv1.2 nếu SMTP_TLS=true
# SMTP_OPPORTUNISTIC_TLS= # mặc định: true nếu SMTP_TLS=true

# OPENSEARCH_USE=false # mặc định: false
# OPENSEARCH_NODE= # bắt buộc nếu OPENSEARCH_USE=true
# OPENSEARCH_USERNAME= # tùy chọn
# OPENSEARCH_PASSWORD= # tùy chọn

# AUTO_MIGRATION=true # mặc định: true

# MASTER_API_KEY= # mặc định: không có

# BASE_URL=https://api.example.com # URL công khai của API server dùng trong tài liệu Swagger (tùy chọn)

# AUTO_FEEDBACK_DELETION_ENABLED=false # mặc định: false
# AUTO_FEEDBACK_DELETION_PERIOD_DAYS=365*5
```

### Biến môi trường của web server

Tạo tệp `.env` trong thư mục `apps/web` và cấu hình theo `.env.example`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

Để biết chi tiết về biến môi trường, hãy tham khảo tài liệu [Cấu hình biến môi trường](./05-configuration.md).

## Migration cơ sở dữ liệu

Trước khi chạy API server lần đầu, bạn cần tạo schema cho cơ sở dữ liệu. Nếu đặt biến môi trường `AUTO_MIGRATION=true`, migration sẽ tự động chạy khi máy chủ khởi động.

Để chạy migration thủ công:

```bash
cd apps/api
npm run migration:run
```

## Chạy ở chế độ phát triển

### Chạy bằng một lệnh

Để chạy API server và web server ở chế độ phát triển:

```bash
# Từ thư mục gốc của dự án
pnpm dev
```

Lệnh này khởi động đồng thời API server và web server. Mặc định, API server chạy trên cổng 4000 và web server chạy trên cổng 3000.

### Chạy từng package

#### Build package dùng chung

Trước khi chạy ứng dụng web, bạn cần build các package dùng chung:

```bash
# Từ thư mục gốc của dự án
cd packages/ufb-shared
pnpm build
```

#### Build package UI

Trước khi chạy ứng dụng web, bạn cần build các package UI:

```bash
# Từ thư mục gốc của dự án
cd packages/ufb-tailwindcss
pnpm build
```

#### Chạy riêng từng máy chủ

Để chạy riêng từng máy chủ:

```bash
# Chỉ chạy API server
cd apps/api
pnpm dev

# Chỉ chạy web server
cd apps/web
pnpm dev
```

## Build cho production

Để build ứng dụng cho môi trường production:

```bash
# Từ thư mục gốc của dự án
pnpm build
```

Lệnh này build cả API server và web server.

## Chạy ở chế độ production

Để chạy bản build production:

```bash
# Chạy API server
cd apps/api
pnpm start

# Chạy web server
cd apps/web
pnpm start
```

## Tạo kiểu dữ liệu API

Khi backend API đang chạy, bạn có thể tạo kiểu dữ liệu API cho frontend:

```bash
cd apps/web
pnpm generate-api-type
```

Lệnh này tạo kiểu TypeScript từ đặc tả OpenAPI và lưu vào tệp `src/shared/types/api.type.ts`.

**Lưu ý**: Để lệnh này hoạt động đúng, API server phải đang chạy tại `http://localhost:4000`.

## Quản lý chất lượng mã nguồn

### Lint

Để chạy lint:

```bash
pnpm lint
```

### Định dạng mã nguồn

Để chạy kiểm tra định dạng:

```bash
pnpm format
```

### Kiểm thử

Để chạy kiểm thử:

```bash
pnpm test
```

## Tài liệu Swagger

Khi API server đang chạy, bạn có thể xem tài liệu Swagger tại các endpoint sau:

- **Tài liệu API**: http://localhost:4000/docs
- **Tài liệu Admin API**: http://localhost:4000/admin-docs
- **OpenAPI JSON**: http://localhost:4000/docs-json
- **Admin OpenAPI JSON**: http://localhost:4000/admin-docs-json

> **Lưu ý**: Nếu chạy API server trên URL khác (ví dụ: sau reverse proxy), bạn có thể đặt biến môi trường `BASE_URL` để tạo đúng URL endpoint API trong tài liệu Swagger. Ví dụ: `BASE_URL=https://api.example.com`

## Xử lý sự cố

### Các vấn đề thường gặp

1. **Lỗi cài đặt thư viện phụ thuộc**:
   - Xác nhận phiên bản Node.js là v22.19.0 trở lên.
   - Xác nhận phiên bản pnpm là v10.15.0 trở lên.
   - Cập nhật pnpm lên phiên bản mới nhất.
   - Thử chạy `pnpm install --force`.

2. **Lỗi kết nối cơ sở dữ liệu**:
   - Xác nhận MySQL server đang chạy.
   - Xác nhận thông tin đăng nhập cơ sở dữ liệu chính xác.
   - Xác nhận định dạng biến môi trường `MYSQL_PRIMARY_URL` chính xác.
   - Nếu dùng hạ tầng Docker, xác nhận MySQL chạy trên cổng 13306 (không phải 3306).

3. **Lỗi build**:
   - Xác nhận các package UI đã được build (`pnpm build:ui`).
   - Xác nhận đã cài đủ thư viện phụ thuộc.
   - Kiểm tra lỗi TypeScript.

4. **Lỗi khi chạy**:
   - Xác nhận biến môi trường được thiết lập đúng.
   - Xác nhận các cổng cần thiết chưa bị chiếm dụng.
   - Kiểm tra thông báo lỗi trong log.
