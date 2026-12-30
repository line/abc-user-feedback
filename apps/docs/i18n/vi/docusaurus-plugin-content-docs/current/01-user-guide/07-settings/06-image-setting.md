---
sidebar_position: 6
title: 'Cài đặt hình ảnh'
description: 'Tài liệu này hướng dẫn cách thiết lập phương thức lưu trữ và chính sách bảo mật cho hình ảnh đính kèm phản hồi.'
---

# Cài đặt hình ảnh

ABC User Feedback hỗ trợ **tải hình ảnh lên cùng phản hồi** khi người dùng gửi phản hồi. Bằng cách thiết lập phù hợp phương thức lưu trữ và chính sách bảo mật, bạn có thể xây dựng môi trường thu thập phản hồi an toàn và hiệu quả.

![image-setting.png](/img/image/image-setting.png)

---

## Cách truy cập

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **Channel List > [Chọn kênh]** ở menu bên trái
3. Chọn **Image Management** trong các tab phía dưới

---

## Cài đặt tích hợp lưu trữ hình ảnh

Cần tích hợp S3 hoặc bộ lưu trữ tương thích S3 để tải hình ảnh trực tiếp lên máy chủ qua **Multipart Upload API** hoặc để sử dụng chức năng **Presigned URL Download**.

### Các mục bắt buộc

| Mục                   | Mô tả                       | Ví dụ                                     |
| --------------------- | --------------------------- | ----------------------------------------- |
| **Access Key ID**     | ID của key truy cập S3      | `AKIAIOSFODNN7EXAMPLE`                    |
| **Secret Access Key** | Secret của key đó           | `wJalrXUtnFEMI/K7MDENG/...`               |
| **End Point**         | URL endpoint của S3 API     | `https://s3.ap-northeast-1.amazonaws.com` |
| **Region**            | Region của bucket           | `ap-northeast-1`                          |
| **Bucket Name**       | Bucket đích để lưu hình ảnh | `consumer-ufb-images`                     |

### Cài đặt Presigned URL Download

Bạn có thể tăng cường bảo mật khi tải hình ảnh bằng tùy chọn **Presigned URL Download**.

#### Tùy chọn

- **Bật**: Truy cập hình ảnh qua URL dùng một lần đã xác thực (tăng cường bảo mật)
- **Tắt**: URL hình ảnh hiển thị trực tiếp và có thể truy cập công khai

### Kiểm tra kết nối

Sau khi nhập đủ cài đặt, nhấp nút **Test Connection** để kiểm tra kết nối với bộ lưu trữ.

Kết quả kết nối:

- ✅ **Thành công**: Thông báo "Connection test succeeded"
- ❌ **Thất bại**: Kiểm tra lại giá trị đã nhập, quyền của bucket, cài đặt mạng

---

## Danh sách tên miền được phép cho URL hình ảnh

Khi sử dụng **URL hình ảnh** hoặc muốn tăng cường bảo mật, bạn có thể thiết lập danh sách chỉ cho phép các tên miền đáng tin cậy.

### Kiểm tra trạng thái hiện tại

Cài đặt mặc định là **"All image URLs are allowed"**, cho phép URL hình ảnh từ mọi tên miền.

### Thêm vào danh sách được phép

Để chỉ cho phép các tên miền cụ thể nhằm tăng cường bảo mật:

1. Thêm tên miền đáng tin cậy trong khu vực **Whitelist**
2. Ví dụ tên miền:
   - `cdn.yourcompany.com`
   - `images.trusted-partner.io`
   - `storage.googleapis.com`

---

## Dịch vụ lưu trữ được hỗ trợ

### AWS S3

- Dịch vụ lưu trữ đám mây được dùng phổ biến nhất
- Ổn định và có khả năng mở rộng cao

---

## Lưu cài đặt

Sau khi hoàn tất mọi cài đặt, nhấp nút **Save** ở góc trên bên phải để lưu thay đổi.

Sau khi lưu:

- Hình ảnh tải lên mới sẽ theo phương thức đã cấu hình
- Hình ảnh hiện có vẫn giữ theo cài đặt cũ
- Nên kiểm tra lại hoạt động bằng Test Connection

---

## Tài liệu liên quan

- [Cài đặt trường](/vi/user-guide/feedback-management) - Cách thêm trường hình ảnh vào biểu mẫu phản hồi
- [Kiểm tra và lọc phản hồi](/vi/user-guide/feedback-management) - Cách xem hình ảnh đã tải lên trong phản hồi
- [Quản lý API key](./02-api-key-management.md) - Cách quản lý bảo mật API key
