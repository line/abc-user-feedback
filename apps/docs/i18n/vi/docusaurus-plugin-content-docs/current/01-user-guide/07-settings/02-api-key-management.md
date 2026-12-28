---
title: Cài đặt API key
description: Tài liệu này hướng dẫn cách tạo, quản lý và bảo mật API key dùng để tích hợp hệ thống bên ngoài với ABC User Feedback.
sidebar_position: 2
---

# Cài đặt API key

API key là phương tiện xác thực cho phép hệ thống bên ngoài tích hợp an toàn với ABC User Feedback. Tài liệu này hướng dẫn cách tạo, quản lý và bảo mật API key trên giao diện.

![api-key-setting.png](/img/api-key/api-key-setting.png)

---

## Tổng quan về API key

### Vai trò của API key

API key được dùng cho các mục đích sau:

- **Xác thực hệ thống bên ngoài**: Gửi phản hồi từ website, ứng dụng di động
- **Tích hợp tự động**: Thu thập dữ liệu bằng batch job, script
- **Kết nối công cụ bên thứ ba**: Tích hợp với công cụ phân tích, hệ thống giám sát
- **Kiểm soát bảo mật**: Quản lý quyền truy cập độc lập theo từng dự án

### Đặc điểm bảo mật

- **Độc lập theo dự án**: Mỗi dự án được cấp key riêng
- **Quản lý trạng thái**: Có thể kiểm soát ngay bằng trạng thái Active/Inactive

---

## Tạo API key

### Cách truy cập

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **API Key Management** ở menu bên trái

### Quy trình tạo key

#### 1. Nhấp nút tạo

Nhấp nút **Create API Key** ở góc trên bên phải màn hình API Key Management.

#### 2. Tự động tạo và hiển thị

Ngay khi nhấp nút, API key mới được tự động tạo và hiển thị trong một cửa sổ.

**Các thành phần của cửa sổ**:

- **Giá trị API key**: Hiển thị toàn bộ chuỗi key
- **Nút sao chép**: Sao chép ngay vào bộ nhớ tạm

---

## Quản lý danh sách API key

### Cấu trúc màn hình danh sách

Các API key đã tạo được quản lý dưới dạng bảng.

#### Thông tin các cột

| Cột         | Mô tả                    | Dạng hiển thị                    |
| ----------- | ------------------------ | -------------------------------- |
| **API Key** | Giá trị key đã tạo       | `AbcdEfgh...`                    |
| **Status**  | Trạng thái hiện tại      | Active / Inactive                |
| **Created** | Ngày giờ tạo key         | `2024-03-15 14:30`               |
| **Actions** | Các nút thao tác quản lý | Nút thay đổi trạng thái, nút xóa |

#### Cách phân biệt key

Vì không thể xem lại toàn bộ giá trị key, hãy phân biệt key bằng các cách sau:

- **Thời điểm tạo**: Kiểm tra key được tạo khi nào
- **Ghi chú mục đích sử dụng**: Ghi lại riêng mục đích của key

---

## Quản lý trạng thái API key

![api-key-detail.png](/img/api-key/api-key-detail.png)

### Chuyển đổi Active / Inactive

Có thể bật/tắt từng API key ngay lập tức.

#### Ý nghĩa trạng thái

| Trạng thái   | Mô tả                          | Kết quả gọi API   |
| ------------ | ------------------------------ | ----------------- |
| **Active**   | Có thể dùng để gọi API thực tế | Xử lý bình thường |
| **Inactive** | Bị chặn gọi API                | 401 Unauthorized  |

#### Cách thay đổi trạng thái

1. Nhấp công tắc ở cột **Status** trong danh sách API key
2. Trạng thái thay đổi ngay và hiển thị trên màn hình
3. Các hệ thống bên ngoài đang dùng key đó bị ảnh hưởng ngay lập tức

---

## Xóa API key

### Khi nào nên xóa

Nên xóa API key trong các trường hợp sau:

- **Key bị lộ**: Khi key vô tình bị công khai
- **Dự án kết thúc**: Khi không còn sử dụng dự án đó
- **Chính sách bảo mật**: Theo chính sách thay key định kỳ
- **Key không sử dụng**: Dọn dẹp các key không còn dùng

### Cách xóa

#### 1. Nhấp nút xóa

Nhấp nút xóa ở cột **Actions** của key cần xóa trong danh sách.

#### 2. Xác nhận xóa

Đồng ý xóa trong hộp thoại xác nhận.

#### 3. Hoàn tất xóa

Khi nhấp nút **Delete**, key bị xóa ngay và biến mất khỏi danh sách.

---

## Tài liệu liên quan

- [Hướng dẫn tích hợp API](/vi/developer-guide/api-integration) - Triển khai tích hợp thực tế bằng API key
- [Quản lý dự án](/vi/user-guide/project-management) - Quản lý API key theo từng dự án
