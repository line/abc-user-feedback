---
title: Cài đặt tenant
description: Tài liệu này hướng dẫn cách quản lý thông tin tenant, phương thức đăng nhập, người dùng và các cài đặt khác áp dụng cho toàn tổ chức trong ABC User Feedback.
sidebar_position: 1
---

# Cài đặt tenant

Cài đặt tenant là chức năng quản lý ở cấp cao nhất của ABC User Feedback, gồm các cài đặt quan trọng ảnh hưởng đến toàn tổ chức. Tài liệu này hướng dẫn cách quản lý thông tin tenant, cấu hình phương thức đăng nhập và quản lý toàn bộ người dùng.

> **Lưu ý**: Chỉ người dùng có **quyền Super Admin** mới truy cập được các cài đặt này.

---

## Thông tin tenant

Tenant là đơn vị cấp cao nhất của tổ chức, bao gồm mọi dự án và người dùng.

### Cách truy cập

1. Nhấp biểu tượng **Home** ở menu góc trên bên phải
2. Chọn **Tenant Information** ở menu bên trái

### Các mục có thể chỉnh sửa

| Mục             | Mô tả                                                | Chỉnh sửa | Ví dụ                                  |
| --------------- | ---------------------------------------------------- | --------- | -------------------------------------- |
| **ID**          | Định danh duy nhất của tenant (hệ thống tự động tạo) | ❌ Không  | `1`                                    |
| **Name**        | Tên tenant (tên tổ chức, tên công ty, v.v.)          | ✅ Có     | `Công ty ABC`                          |
| **Description** | Mô tả tenant (tùy chọn)                              | ✅ Có     | `Hệ thống quản lý phản hồi khách hàng` |

### Cách chỉnh sửa thông tin

1. Sửa trường **Name** hoặc **Description**
2. Nhấp nút **Save** ở góc trên bên phải
3. Thông báo thành công hiển thị khi đã lưu

> Tên tenant có thể hiển thị trên giao diện đăng nhập.

---

## Cài đặt đăng nhập

Cấu hình phương thức xác thực mà người dùng sử dụng khi truy cập hệ thống.

### Cách truy cập

1. Nhấp biểu tượng **Home** ở menu góc trên bên phải
2. Chọn **Login Management** ở menu bên trái

### Phương thức đăng nhập được hỗ trợ

#### 1. Đăng nhập bằng email

Phương thức mặc định kết hợp email và mật khẩu.

**Đặc điểm**:

- Được bật mặc định, không cần thiết lập thêm
- Trình tự: mời người dùng → xác minh email → đặt mật khẩu
- Có chức năng đặt lại mật khẩu

**Chính sách mật khẩu**:

- Tối thiểu 8 ký tự
- Nên có chữ cái, số và ký tự đặc biệt
- Không cho phép ký tự lặp liên tiếp (ví dụ: `aa`, `11`)

#### 2. Đăng nhập bằng Google

Phương thức đăng nhập bằng tài khoản mạng xã hội qua Google OAuth 2.0.

**Cách thiết lập**:

1. **Bật Google Login**: Chuyển công tắc sang ON
2. **Cần thiết lập trên Google Cloud Console**

> **Lưu ý**: Để biết chi tiết cách tích hợp Google OAuth, hãy tham khảo [Hướng dẫn tích hợp OAuth](/vi/developer-guide/oauth-integration).

#### 3. Đăng nhập bằng OAuth tùy chỉnh

Phương thức sử dụng máy chủ OAuth riêng hoặc nhà cung cấp OAuth khác.

**Các mục thiết lập**:

| Mục               | Mô tả                                       | Ví dụ                                      |
| ----------------- | ------------------------------------------- | ------------------------------------------ |
| **Provider Name** | Tên hiển thị trên nút đăng nhập             | `Sign in with Microsoft`                   |
| **Client ID**     | Client ID của OAuth                         | `abc123xyz`                                |
| **Client Secret** | Client secret của OAuth                     | `supersecret`                              |
| **Auth URL**      | URL yêu cầu xác thực                        | `https://auth.example.com/oauth2/auth`     |
| **Token URL**     | URL yêu cầu token                           | `https://auth.example.com/oauth2/token`    |
| **User Info URL** | URL yêu cầu thông tin người dùng            | `https://auth.example.com/oauth2/userinfo` |
| **Scope**         | Phạm vi quyền cần yêu cầu                   | `openid email profile`                     |
| **Email Key**     | Tên trường email trong thông tin người dùng | `email`                                    |

**Trình tự thiết lập**:

1. Nhập thông tin máy chủ OAuth vào từng trường
2. Nhấp nút **Save** để lưu
3. Nút có Provider Name đã thiết lập hiển thị trên màn hình đăng nhập

### Kết hợp các phương thức đăng nhập

Có thể bật nhiều phương thức đăng nhập cùng lúc:

- **Chỉ email**: Chỉ hiển thị biểu mẫu đăng nhập mặc định
- **Email + Google**: Biểu mẫu đăng nhập + nút "Sign in with Google"
- **Email + tùy chỉnh**: Biểu mẫu đăng nhập + nút OAuth tùy chỉnh

### Kiểm tra cài đặt đăng nhập

Sau khi thay đổi cài đặt, hãy nhớ kiểm tra:

1. Truy cập trang đăng nhập ở chế độ ẩn danh của trình duyệt
2. Xác nhận các phương thức đăng nhập đã cấu hình hiển thị đúng
3. Thử đăng nhập thực tế bằng từng phương thức

---

## Quản lý người dùng

Chức năng quản lý tập trung toàn bộ người dùng của tenant.

### Cách truy cập

1. Nhấp biểu tượng **Home** ở menu góc trên bên phải
2. Chọn **User Management** ở menu bên trái

### Xem danh sách người dùng

#### Thông tin hiển thị

| Cột        | Mô tả                           | Ví dụ hiển thị      |
| ---------- | ------------------------------- | ------------------- |
| Email      | Email tài khoản đăng nhập       | `user@company.com`  |
| Name       | Tên người dùng (từ hồ sơ)       | `Nguyễn Văn A`      |
| Department | Phòng ban                       | `Nhóm phát triển`   |
| Type       | Loại người dùng                 | `SUPER` / `GENERAL` |
| Project    | Danh sách dự án có thể truy cập | `Dự án A, Dự án B`  |
| Created    | Ngày giờ tạo tài khoản          | `2024-03-15 14:30`  |

#### Mô tả loại người dùng

| Loại      | Mô tả                                                                              | Phạm vi quyền    |
| --------- | ---------------------------------------------------------------------------------- | ---------------- |
| `SUPER`   | Có thể truy cập mọi dự án và cài đặt. Đóng vai trò quản trị viên của toàn hệ thống | Toàn bộ tenant   |
| `GENERAL` | Chỉ có thể truy cập các dự án được chỉ định                                        | Chỉ dự án cụ thể |

### Tìm kiếm và lọc người dùng

Bạn có thể nhanh chóng tìm người dùng mong muốn khi có nhiều người dùng.

#### Chức năng lọc

Nhấp nút **Filter** ở phía trên để thiết lập điều kiện.

**Điều kiện lọc**:

- **Email**: Tìm theo địa chỉ email
- **Name**: Tìm theo tên người dùng
- **Department**: Tìm theo tên phòng ban

**Toán tử**:

- **CONTAINS**: Có chứa giá trị
- **IS**: Khớp chính xác

### Mời người dùng

Mời người dùng mới vào hệ thống.

#### Cách mời

1. Nhấp nút **Invite User** ở góc trên bên phải
2. Nhập thông tin lời mời

| Mục         | Mô tả                                | Tùy chọn                      |
| ----------- | ------------------------------------ | ----------------------------- |
| **Email**   | Địa chỉ email của người dùng cần mời | Bắt buộc nhập                 |
| **Type**    | Loại người dùng                      | `GENERAL` / `SUPER`           |
| **Project** | Dự án cho phép truy cập              | Chọn trong danh sách dự án    |
| **Role**    | Vai trò trong dự án đó               | `Admin` / `Editor` / `Viewer` |

3. Nhấp nút **Invite** để hoàn tất lời mời

#### Quy trình sau khi mời

1. Hệ thống gửi email đến người dùng được mời
2. Người dùng nhấp vào liên kết trong email để đăng ký
3. Sau khi đăng ký xong, người dùng được tự động thêm vào dự án đã chỉ định

### Chỉnh sửa thông tin người dùng

Bạn có thể chỉnh sửa thông tin và quyền của người dùng hiện có.

#### Cách chỉnh sửa

1. Nhấp vào người dùng cần chỉnh sửa trong danh sách
2. Cửa sổ **Edit User** mở ra

#### Các mục có thể chỉnh sửa

| Mục       | Chỉnh sửa | Mô tả                                            |
| --------- | --------- | ------------------------------------------------ |
| **Email** | ❌ Không  | Không thể thay đổi vì là định danh của tài khoản |
| **Type**  | ✅ Có     | Có thể chuyển đổi giữa `GENERAL` ↔ `SUPER`       |

#### Lưu và áp dụng

1. Sửa các thông tin cần thiết
2. Nhấp nút **Save**
3. Thay đổi được áp dụng ngay và có hiệu lực từ lần đăng nhập tiếp theo của người dùng

### Xóa người dùng

Bạn có thể xóa người dùng không còn sử dụng hệ thống.

#### Cách xóa

1. Nhấp nút **Delete** ở cuối cửa sổ chỉnh sửa người dùng
2. Đồng ý xóa trong hộp thoại xác nhận

#### Lưu ý khi xóa

- **Không thể khôi phục**: Tài khoản người dùng đã xóa không thể khôi phục
- **Mất quyền truy cập ngay**: Mọi quyền truy cập hệ thống bị chặn ngay khi xóa

---

## Tài liệu liên quan

- [Quản lý dự án](../02-project-management.md) - Quản lý thành viên và quyền theo từng dự án
- [Hướng dẫn tích hợp OAuth](../../02-developer-guide/03-oauth-integration.md) - Triển khai kỹ thuật cài đặt OAuth
- [Tích hợp API](/vi/developer-guide/api-integration) - Quản lý người dùng qua API
