---
title: Cài đặt issue tracker
description: Tài liệu này hướng dẫn cách tích hợp issue của ABC User Feedback với issue tracker bên ngoài (Jira, v.v.) để theo dõi và liên kết issue.
sidebar_position: 3
---

# Cài đặt issue tracker

Với cài đặt issue tracker, bạn có thể tích hợp issue của ABC User Feedback với hệ thống quản lý issue bên ngoài (Jira, v.v.). Bạn có thể gắn liên kết ticket bên ngoài vào issue nội bộ để kết nối tự nhiên với quy trình phát triển.

---

## Tổng quan về issue tracker

### Mục đích tích hợp

Tích hợp issue tracker được dùng cho các mục đích sau:

- **Kết nối quy trình làm việc**: Kết nối phản hồi khách hàng với công việc phát triển
- **Theo dõi issue**: Ánh xạ một-một giữa issue nội bộ và ticket bên ngoài
- **Chia sẻ tiến độ**: Đồng bộ thông tin giữa nhóm phát triển và nhóm hỗ trợ khách hàng
- **Nâng cao hiệu quả**: Tránh công việc trùng lặp và giữ được ngữ cảnh

### Cách thức tích hợp

- **Liên kết thủ công**: Nhập thủ công số ticket bên ngoài vào issue của ABC
- **Tự động tạo URL**: Tự động tạo liên kết từ Base URL và Project Key đã cấu hình
- **Chuyển nhanh bằng một cú nhấp**: Nhấp vào liên kết đã tạo để chuyển ngay đến hệ thống bên ngoài

> **Lưu ý**: Không hỗ trợ đồng bộ hai chiều theo thời gian thực. Nếu cần đồng bộ, chẳng hạn khi trạng thái thay đổi, hãy sử dụng [Webhook](./04-webhook-management.md).

---

## Truy cập màn hình cài đặt

### Cách truy cập

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **Issue Tracker Management** ở menu bên trái

### Cấu trúc màn hình cài đặt

Màn hình quản lý issue tracker gồm các phần sau:

- **Issue Tracking System**: Danh sách thả xuống để chọn hệ thống cần tích hợp
- **Cài đặt kết nối**: Khu vực nhập thông tin kết nối
- **Xem trước liên kết**: Xem trước liên kết sẽ được tạo
- **Test Connection**: Nút kiểm tra kết nối

---

## Cài đặt tích hợp Jira

### Chọn hệ thống

#### 1. Thiết lập Issue Tracking System

Chọn **Jira** trong danh sách thả xuống.

### Nhập thông tin kết nối

#### 2. Thiết lập Base URL

Nhập địa chỉ gốc của hệ thống Jira.

| Ví dụ nhập                          | Mô tả                   |
| ----------------------------------- | ----------------------- |
| `https://yourcompany.atlassian.net` | Jira Cloud              |
| `https://jira.company.com`          | Jira Server tự vận hành |
| `https://jira.internal:8080`        | Jira trong mạng nội bộ  |

**Lưu ý**:

- Phải có giao thức `https://` hoặc `http://`
- Bỏ dấu gạch chéo (`/`) ở cuối
- Ghi cả số cổng nếu có

#### 3. Thiết lập Project Key

Nhập key duy nhất của dự án Jira.

| Ví dụ nhập | Mô tả                            |
| ---------- | -------------------------------- |
| `PROJ`     | Project key thông thường         |
| `DEV`      | Dự án của nhóm phát triển        |
| `CS`       | Dự án của nhóm hỗ trợ khách hàng |
| `BUG`      | Dành riêng cho quản lý lỗi       |

**Cách kiểm tra Project Key**:

1. Truy cập dự án trong Jira
2. Phần trước dấu `-` trong số issue là Project Key
3. Ví dụ: Trong `PROJ-123`, `PROJ` là Project Key

### Xem trước liên kết

Bạn có thể xem trước liên kết sẽ được tạo từ thông tin đã cấu hình.

#### Cấu trúc liên kết

```
Base URL + /browse/ + Project Key + - + Số issue
```

**Ví dụ**:

- Base URL: `https://yourcompany.atlassian.net`
- Project Key: `PROJ`
- Số issue: `123` (người dùng nhập)
- **Liên kết được tạo**: `https://yourcompany.atlassian.net/browse/PROJ-123`

#### Kiểm tra định dạng liên kết

Dùng bản xem trước để kiểm tra:

- Định dạng URL có đúng không
- Có truy cập được issue thực tế trên Jira không
- Các thành viên có quyền truy cập không

---

## Liên kết ticket với issue

### Nhập số ticket

Sau khi cài đặt issue tracker, bạn có thể liên kết ticket bên ngoài với từng issue.

#### Cách liên kết

1. Nhấp vào issue mong muốn trong tab **Issue**
2. Bảng **Issue Details** mở ra ở bên phải
3. Nhập số ticket bên ngoài vào trường **Ticket**

#### Định dạng nhập

| Cách nhập | Mô tả       | Liên kết được tạo                          |
| --------- | ----------- | ------------------------------------------ |
| `123`     | Chỉ nhập số | `https://jira.company.com/browse/PROJ-123` |

Hệ thống tự động thêm Project Key nên bạn chỉ cần nhập số.

### Tự động tạo liên kết

Sau khi nhập số ticket, nhấp nút **Save** để tự động tạo liên kết.

#### Đặc điểm của liên kết

- **Chuyển trang khi nhấp**: Nhấp vào liên kết sẽ mở issue Jira trong tab mới
- **Biểu tượng liên kết ngoài**: Biểu tượng liên kết ngoài hiển thị bên cạnh liên kết
- **Có thể chỉnh sửa**: Có thể thay đổi số ticket ở chế độ Edit

### Hủy liên kết

Để gỡ liên kết với ticket bên ngoài:

1. Nhấp nút **Edit** trong bảng chi tiết issue
2. Xóa nội dung trong trường **Ticket**
3. Lưu thay đổi bằng nút **Save**

---

## Tài liệu liên quan

- [Quản lý issue](/vi/user-guide/issue-management) - Cách tạo issue và liên kết ticket
- [Quản lý webhook](/vi/user-guide/settings/webhook-management) - Thông báo cho hệ thống bên ngoài khi trạng thái issue thay đổi
- [Hướng dẫn tích hợp API](/vi/developer-guide/api-integration) - Quản lý issue qua API
