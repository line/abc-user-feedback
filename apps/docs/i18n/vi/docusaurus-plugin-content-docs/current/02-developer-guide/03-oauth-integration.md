---
sidebar_position: 3
title: 'Tích hợp OAuth'
description: 'Tài liệu này hướng dẫn cách tích hợp đăng nhập một lần (SSO) qua Google OAuth và nhà cung cấp OAuth tùy chỉnh.'
---

# Tích hợp OAuth

Khi thiết lập đăng nhập một lần (SSO) dựa trên OAuth 2.0 trong ABC User Feedback, người dùng có thể đăng nhập bằng tài khoản hiện có (Google, Microsoft, GitHub, v.v.) mà không cần tạo tài khoản riêng. Điều này giúp người dùng thuận tiện hơn và rất cần thiết khi triển khai xác thực tích hợp trong môi trường doanh nghiệp.

---

## Tổng quan về tích hợp OAuth

Các phương thức OAuth được ABC User Feedback hỗ trợ:

### 1. Google OAuth

- Có sẵn mặc định, không cần thiết lập thêm
- Đăng nhập dễ dàng bằng tài khoản Google

### 2. Nhà cung cấp OAuth tùy chỉnh

- Hệ thống xác thực nội bộ
- Các dịch vụ khác tương thích OAuth 2.0/OpenID Connect

Sau khi thiết lập, OAuth có thể dùng song song với đăng nhập bằng email. Bạn cũng có thể chỉ cho phép OAuth theo chính sách của tổ chức.

---

## Cài đặt tích hợp Google OAuth

### Thiết lập trên Google Cloud Console

#### 1. Truy cập Google Cloud Console

Truy cập [Google Cloud Console](https://console.cloud.google.com) và tạo dự án mới hoặc chọn dự án hiện có.

#### 2. Tạo OAuth 2.0 Client ID

1. Chuyển đến menu **APIs & Services > Credentials**
2. Chọn **+ Create Credentials > OAuth Client ID**
3. Chọn loại ứng dụng là **Web Application**

#### 3. Thiết lập Authorized Redirect URIs

Thêm URL sau vào **Authorized Redirect URIs**:

```
https://your-domain.com/auth/oauth-callback
```

Ví dụ:

- `https://feedback.company.com/auth/oauth-callback`
- `http://localhost:3000/auth/oauth-callback` (môi trường phát triển)

#### 4. Kiểm tra thông tin client

Sau khi tạo xong, kiểm tra và sao chép các thông tin sau:

- **Client ID**: `1234567890-abc123def456.apps.googleusercontent.com`
- **Client Secret**: `GOCSPX-abcdef123456`

### Cài đặt Google OAuth trong ABC User Feedback

Để sử dụng Google OAuth, hãy thực hiện các bước sau:

#### 1. Bật cài đặt Google OAuth

Trong **Settings > Login Management**:

1. Bật công tắc **OAuth2.0 Login**
2. Chọn **Login Button Type** là "Google Login"
3. Nhập thông tin lấy từ Google Cloud Console:
   - **Client ID**: Client ID đã tạo trên Google Cloud Console
   - **Client Secret**: Client secret đã tạo trên Google Cloud Console
   - **Authorization Code Request URL**: `https://accounts.google.com/o/oauth2/v2/auth`
   - **Scope**: `openid email profile`
   - **Access Token URL**: `https://oauth2.googleapis.com/token`
   - **User Profile Request URL**: `https://www.googleapis.com/oauth2/v2/userinfo`
   - **Email Key**: `email`

#### 2. Đăng ký Redirect URI

Thêm URL sau vào **Authorized Redirect URIs** trên Google Cloud Console:

```
https://your-domain.com/auth/oauth-callback
```

Với môi trường phát triển:

```
http://localhost:3000/auth/oauth-callback
```

---

## Tích hợp nhà cung cấp OAuth tùy chỉnh

### Tích hợp hệ thống xác thực nội bộ

ABC User Feedback có thể tích hợp với hệ thống xác thực nội bộ trong môi trường doanh nghiệp. Hầu hết hệ thống xác thực nội bộ đều hỗ trợ chuẩn OAuth 2.0 hoặc OpenID Connect, nên có thể tích hợp qua luồng OAuth tiêu chuẩn.

#### Thông tin cần có để thiết lập hệ thống xác thực nội bộ

Để tích hợp với hệ thống xác thực nội bộ, bạn cần các thông tin sau:

1. **Đăng ký OAuth client**

   - Client ID
   - Client Secret
   - Redirect URI: `https://your-domain.com/auth/oauth-callback`

2. **Thông tin endpoint OAuth**

   - Authorization URL (URL yêu cầu xác thực)
   - Token URL (URL trao đổi token)
   - User Info URL (URL truy vấn thông tin người dùng)

3. **Phạm vi quyền (Scope)**
   - Quyền truy cập thông tin hồ sơ người dùng
   - Quyền truy cập địa chỉ email

#### Ví dụ hệ thống xác thực nội bộ thông thường

| Mục                                | Mô tả                                            | Ví dụ hệ thống nội bộ                      |
| ---------------------------------- | ------------------------------------------------ | ------------------------------------------ |
| **Login Button Type**              | Loại nút đăng nhập                               | `CUSTOM`                                   |
| **Login Button Name**              | Tên hiển thị trên nút đăng nhập                  | `Đăng nhập bằng tài khoản công ty`         |
| **Client ID**                      | Client ID của OAuth                              | `company-auth-client-123`                  |
| **Client Secret**                  | Client secret                                    | `company-secret-abc123`                    |
| **Authorization Code Request URL** | URL yêu cầu xác thực người dùng                  | `https://auth.company.com/oauth/authorize` |
| **Scope**                          | Phạm vi quyền cần yêu cầu                        | `openid email profile`                     |
| **Access Token URL**               | URL yêu cầu token                                | `https://auth.company.com/oauth/token`     |
| **User Profile Request URL**       | API truy vấn thông tin người dùng                | `https://auth.company.com/api/user`        |
| **Email Key**                      | Tên trường email trong JSON thông tin người dùng | `email` hoặc `mail`                        |

### Các dịch vụ khác tương thích OAuth 2.0/OpenID Connect

ABC User Feedback có thể tích hợp với mọi dịch vụ xác thực tuân theo chuẩn OAuth 2.0 hoặc OpenID Connect.

#### Các loại dịch vụ được hỗ trợ

- **Nhà cung cấp OpenID Connect**: Dịch vụ hỗ trợ giao thức OpenID Connect tiêu chuẩn
- **Nhà cung cấp OAuth 2.0**: Dịch vụ hỗ trợ luồng OAuth 2.0 Authorization Code
- **Máy chủ xác thực tùy chỉnh**: Dịch vụ tự xây dựng cung cấp endpoint OAuth tiêu chuẩn

#### Cách thiết lập tích hợp

Cấu hình OAuth tùy chỉnh trong **Settings > Login Management**:

1. **Đăng nhập bằng tài khoản quản trị viên** và chuyển đến menu **Settings > Login Management**
2. Bật công tắc **OAuth2.0 Login**
3. Chọn **Login Button Type** là `CUSTOM`
4. Nhập thông tin nhận từ nhà cung cấp dịch vụ xác thực:
   - **Login Button Name**: Chữ hiển thị trên nút đăng nhập (ví dụ: "Đăng nhập bằng tài khoản công ty")
   - **Client ID**: Định danh OAuth client
   - **Client Secret**: Secret để xác thực client
   - **Authorization Code Request URL**: URL yêu cầu xác thực người dùng
   - **Scope**: Phạm vi quyền cần yêu cầu (cách nhau bằng dấu cách, ví dụ: "openid email profile")
   - **Access Token URL**: URL yêu cầu access token
   - **User Profile Request URL**: URL truy vấn thông tin hồ sơ người dùng
   - **Email Key**: Tên trường email trong JSON thông tin người dùng (ví dụ: "email" hoặc "mail")

---

## Tài liệu liên quan

- [Quản lý đăng nhập](/vi/user-guide/settings/tenant-settings) - Cách cấu hình OAuth trên giao diện
