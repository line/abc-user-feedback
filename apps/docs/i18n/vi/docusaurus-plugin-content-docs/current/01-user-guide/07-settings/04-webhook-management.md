---
sidebar_position: 4
title: 'Cài đặt webhook'
description: 'Tài liệu này hướng dẫn cách thiết lập webhook để tự động tích hợp với hệ thống bên ngoài và gửi thông báo khi có sự kiện.'
---

# Cài đặt webhook

Webhook là tính năng **tự động gửi thông báo đến hệ thống bên ngoài khi xảy ra sự kiện cụ thể** trong ABC User Feedback. Bạn có thể chuyển các sự kiện như tạo phản hồi hay thay đổi trạng thái issue theo thời gian thực đến dịch vụ bên ngoài (Slack, Discord, máy chủ riêng, v.v.). Để biết chi tiết cách tích hợp, hãy tham khảo tài liệu [Tích hợp webhook](/vi/developer-guide/webhook-integration).

![webhook-setting](/img/webhook/webhook-setting.png)

---

## Cách truy cập

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **Webhook Integration** ở menu bên trái

---

## Tổng quan màn hình tích hợp webhook

![webhook-list.png](/img/webhook/webhook-list.png)

Màn hình tích hợp webhook gồm các phần sau:

### Cấu trúc bảng danh sách webhook

| Cột               | Mô tả                             |
| ----------------- | --------------------------------- |
| **On/Off**        | Công tắc bật/tắt webhook          |
| **Name**          | Tên webhook                       |
| **URL**           | Endpoint bên ngoài nhận thông báo |
| **Event Trigger** | Các sự kiện đã đăng ký            |
| **Created**       | Ngày giờ tạo webhook              |

---

## Tạo webhook mới

![webhook-create](/img/webhook/webhook-create.png)

### 1. Bắt đầu đăng ký webhook

Nhấp nút **Register Webhook** ở góc trên bên phải để mở cửa sổ đăng ký webhook.

### 2. Nhập thông tin cơ bản

#### Các mục bắt buộc

| Mục      | Mô tả                           |
| -------- | ------------------------------- |
| **Name** | Tên dùng để nhận biết webhook   |
| **URL**  | Endpoint nhận yêu cầu HTTP POST |

### 3. Thiết lập token (tùy chọn)

Bạn có thể thiết lập token xác thực trong trường **Token**:

- Nhấp nút **Generate** để tự động tạo
- Hoặc nhập trực tiếp giá trị token

### 4. Chọn sự kiện

Bạn có thể chọn sự kiện cần đăng ký theo từng kênh:

#### Các loại sự kiện được hỗ trợ

Với mỗi kênh (VOC, Review, Survey, VOC Test), bạn có thể chọn các sự kiện sau:

| Loại sự kiện            | Mô tả                                |
| ----------------------- | ------------------------------------ |
| **Feedback Creation**   | Khi có phản hồi mới được đăng ký     |
| **Issue Registration**  | Khi có issue mới được tạo            |
| **Issue Status Change** | Khi trạng thái issue thay đổi        |
| **Issue Creation**      | Khi issue được liên kết với phản hồi |

### 5. Lưu webhook

Sau khi nhập đủ thông tin:

1. Nhấp nút **OK** để tạo webhook
2. Có thể hủy bằng nút **Cancel**

---

## Quản lý trạng thái webhook

### Bật/tắt webhook

Bạn có thể thay đổi trạng thái bằng cách nhấp công tắc ở cột **On/Off** của từng webhook trong danh sách:

- **On (Bật)**: Gửi theo thời gian thực khi có sự kiện
- **Off (Tắt)**: Webhook được giữ lại nhưng ngừng gửi

### Khi nào nên tạm thời tắt

- Khi máy chủ bên ngoài đang bảo trì
- Khi thay đổi URL webhook
- Khi cần ngăn thông báo spam

---

## Chỉnh sửa và xóa webhook

### Chỉnh sửa webhook

Nhấp vào webhook cần sửa trong danh sách để mở cửa sổ chỉnh sửa:

#### Các mục có thể chỉnh sửa

- Tên webhook
- URL đích
- Giá trị token
- Thêm/bớt loại sự kiện

### Xóa webhook

Để xóa hoàn toàn một webhook:

1. Chọn tùy chọn xóa trong cửa sổ chỉnh sửa
2. Hoặc nhấp trực tiếp nút xóa trong danh sách (nếu giao diện có nút xóa)

---

## Kiểm tra webhook

### Cách kiểm tra thủ công

1. **Kiểm tra tạo phản hồi**:
   - Đăng ký phản hồi thử nghiệm để kiểm tra sự kiện `Feedback Creation`
2. **Kiểm tra quản lý issue**:
   - Tạo issue hoặc thay đổi trạng thái để kiểm tra các sự kiện liên quan
3. **Kiểm tra dịch vụ bên ngoài**:
   - Kiểm tra tin nhắn nhận được trên Slack, Discord, v.v.

---

## Ví dụ tích hợp thường gặp

### Cài đặt webhook cho Slack

```
Name: Thông báo Slack
URL: https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXX
Events: Feedback Creation, Issue Registration (tất cả kênh)
```

### Cài đặt webhook cho Discord

```
Name: Thông báo Discord cho nhóm phát triển
URL: https://discord.com/api/webhooks/123456789/abcdefghijk
Events: Issue Status Change (chỉ kênh VOC)
```

### Tích hợp máy chủ riêng

```
Name: Hệ thống phân tích nội bộ
URL: https://api.yourcompany.com/webhooks/feedback
Token: your-generated-token
Events: Tất cả sự kiện (tất cả kênh)
```

---

## Tài liệu liên quan

- [Hướng dẫn webhook cho nhà phát triển](/vi/developer-guide/webhook-integration) - Cách triển khai máy chủ nhận webhook
- [Quản lý API key](./02-api-key-management.md) - Cài đặt xác thực bằng API key
