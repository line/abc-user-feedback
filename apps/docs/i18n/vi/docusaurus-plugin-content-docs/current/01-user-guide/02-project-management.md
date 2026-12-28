---
title: Dự án
description: Tài liệu này hướng dẫn cách tạo, cấu hình và quản lý dự án trong ABC User Feedback, cũng như cách thiết lập vai trò và quyền của thành viên.
sidebar_position: 2
---

# Dự án

Trong ABC User Feedback, **dự án** là đơn vị cơ bản nhất để thu thập và phân tích phản hồi. Tài liệu này trình bày các tính năng từ tạo dự án đến quản lý nhóm và thiết lập quyền.

---

## Tổng quan về dự án

Dự án có cấu trúc phân cấp như sau:

```
Tenant
 └── Dự án (có thể có nhiều)
     ├── Kênh (có thể có nhiều)
     ├── Thành viên và vai trò
     ├── Tích hợp issue tracker
     ├── Tích hợp webhook
     ├── Tính năng AI
     └── API key
```

Mỗi dự án là một đơn vị quản lý gồm nhiều kênh, có thể thiết lập và vận hành độc lập thành viên, vai trò, tích hợp issue tracker, tích hợp hệ thống bên ngoài, v.v.

---

## Tạo dự án

### Quyền truy cập

Chỉ **Super user** mới có thể tạo dự án. Người dùng thông thường có thể tham gia khi được mời làm thành viên của dự án hiện có.

> Nếu cần quyền Super user, hãy liên hệ quản trị viên hệ thống.

### Cách truy cập

Có hai cách để tạo dự án mới:

1. **Đăng nhập lần đầu**: Trình hướng dẫn tạo dự án tự động bắt đầu
2. **Tạo thêm dự án**: Nhấp nút **Create Project** ở đầu thanh bên trái

### Bước 1: Thông tin cơ bản của dự án

![create-project-1](/img/project/1.png)

Khi tạo dự án, hãy nhập các thông tin sau:

| Mục             | Mô tả                                                 | Ví dụ                                                     |
| --------------- | ----------------------------------------------------- | --------------------------------------------------------- |
| **Name**        | Tên dự án (bắt buộc)                                  | `Ứng dụng di động`, `Chăm sóc khách hàng`, `Dịch vụ beta` |
| **Description** | Mô tả ngắn gọn (tùy chọn)                             | `Thu thập phản hồi người dùng ứng dụng iOS/Android`       |
| **Time Zone**   | Múi giờ tham chiếu cho phản hồi và báo cáo (bắt buộc) | `Asia/Seoul`                                              |

> Múi giờ ảnh hưởng đến **thống kê trên dashboard**.

**Khi hoàn tất**: Sau khi nhập đủ thông tin, nhấp nút **Next**.

### Bước 2: Thêm thành viên (tùy chọn)

![create-project-2](/img/project/2.png)

Bạn có thể **bỏ qua** bước này và thêm thành viên bất cứ lúc nào trong phần cài đặt dự án.

#### Thêm thành viên

1. Nhấp nút **Register Member** ở góc trên bên phải
2. Nhập các mục sau:
   - **Email**: Chọn người dùng đã đăng ký trong hệ thống
   - **Role**: Chọn Admin, Editor hoặc Viewer

> Nếu muốn sử dụng vai trò tùy chỉnh, nhấp nút **Role Management** để thiết lập thêm.

**Khi hoàn tất**: Kiểm tra danh sách thành viên và nhấp **Next**.

### Bước 3: Tạo API key (tùy chọn)

![create-project-3](/img/project/3.png)

API key được dùng khi thu thập phản hồi từ hệ thống bên ngoài. Bạn có thể tạo sau trong menu cài đặt, nên có thể bỏ qua bước này.

#### Cách tạo key

1. Nhấp nút **Create API Key** ở góc trên bên phải
2. Key được tự động tạo và hiển thị trong danh sách
3. Sao chép key vừa tạo và lưu ở nơi an toàn

### Hoàn tất tạo dự án

![create-project-4](/img/project/4.png)

Sau khi hoàn tất mọi bước, **màn hình tóm tắt** sẽ hiển thị:

- Thông tin dự án: tên, mô tả, múi giờ
- Danh sách thành viên
- API key đã tạo
- Tình trạng thiết lập vai trò

#### Bước tiếp theo

- Để tạo kênh và bắt đầu thu thập phản hồi ngay, nhấp nút **Create Channel**
- Hoặc nhấp nút **Later** để tạo sau

---

## Quản lý cài đặt dự án

![project-setting.png](/img/project/project-setting.png)

### Cách truy cập

Để thay đổi cài đặt dự án:

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **Project Setting** ở menu bên trái

### Chỉnh sửa thông tin cơ bản

Bạn có thể chỉnh sửa các mục sau bất cứ lúc nào:

| Mục             | Mô tả                                                              | Ghi chú                                      |
| --------------- | ------------------------------------------------------------------ | -------------------------------------------- |
| **Name**        | Tên dự án                                                          | Tên hiển thị với các thành viên              |
| **Description** | Mô tả (tùy chọn)                                                   | Mục đích của dự án                           |
| **Time Zone**   | Múi giờ tham chiếu cho thống kê và dữ liệu liên quan đến thời gian | Thay đổi không ảnh hưởng đến dữ liệu hiện có |

**Cách lưu**: Sau khi thay đổi, nhấp nút **Save** ở góc trên bên phải.

### Lưu ý khi thay đổi múi giờ

- Không ảnh hưởng đến thông tin thời gian của phản hồi/issue hiện có
- Dữ liệu thống kê trên dashboard có thể không nhất quán sau khi thay đổi.

### Xóa dự án

#### Quy trình xóa

Để xóa hoàn toàn dự án:

1. Nhấp nút **Delete Project** ở cuối màn hình Project Setting
2. Nhập chính xác tên dự án trong cửa sổ xác nhận
3. Nhấp nút **Delete** để hoàn tất

#### Lưu ý khi xóa

- **Toàn bộ phản hồi, issue và cài đặt trong dự án sẽ bị xóa vĩnh viễn**
- **Không thể hoàn tác**, vì vậy nên sao lưu hoặc xuất dữ liệu trước
- Các kênh và API key liên kết cũng bị xóa theo

---

## Quản lý thành viên

![member-setting.png](/img/project/member-setting.png)

### Xem danh sách thành viên

Để xem các thành viên đang tham gia dự án:

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **Member Management** ở menu bên trái

Danh sách thành viên hiển thị các thông tin sau:

| Mục        | Mô tả                     |
| ---------- | ------------------------- |
| Email      | Email tài khoản           |
| Name       | Tên người dùng (từ hồ sơ) |
| Department | Phòng ban                 |
| Role       | Vai trò trong dự án       |
| Joined     | Ngày tham gia dự án       |

### Mời thành viên mới

![member-register.png](/img/project/member-register.png)

#### Quy trình mời

1. Nhấp nút **Register Member**
2. Nhập thông tin lời mời:

| Mục       | Mô tả                                         |
| --------- | --------------------------------------------- |
| **Email** | Email của người dùng cần mời                  |
| **Role**  | Vai trò cần gán (Admin, Editor, Viewer, v.v.) |

3. Nhấp nút **Invite** để hoàn tất lời mời

### Chỉnh sửa thông tin thành viên

Để chỉnh sửa thông tin thành viên hiện có:

1. Nhấp vào hàng của thành viên cần chỉnh sửa trong danh sách
2. Trong cửa sổ hiện ra, bạn có thể thay đổi Role
3. Nhấp nút **Save** để lưu thay đổi

### Xóa thành viên

Để xóa một thành viên khỏi dự án:

1. Nhấp nút **Delete** ở cuối cửa sổ chỉnh sửa thành viên
2. Nhấp **Confirm** trong thông báo xác nhận

> Xóa thành viên không xóa các phản hồi/issue do người đó tạo; chỉ quyền truy cập dự án bị gỡ bỏ.

---

## Quản lý vai trò và quyền

![role-setting.png](/img/project/role-setting.png)

### Vai trò mặc định

Hệ thống cung cấp các vai trò mặc định sau:

| Vai trò    | Tóm tắt quyền                                                          |
| ---------- | ---------------------------------------------------------------------- |
| **Admin**  | Truy cập mọi tính năng, bao gồm xóa dự án                              |
| **Editor** | Có thể tạo, sửa và xóa phản hồi/issue. Không thể truy cập phần cài đặt |
| **Viewer** | Chỉ xem. Không thể sửa, xóa hoặc truy cập phần cài đặt                 |

### Tạo vai trò tùy chỉnh

![role-create.png](/img/project/role-create.png)

Bạn có thể tạo vai trò tùy chỉnh khi cần phân quyền chi tiết hơn:

1. Nhấp liên kết **Role Management** trong màn hình Member Management
2. Nhấp nút **Create Role**
3. Nhập tên vai trò và các quyền

### Thiết lập quyền

Với mỗi vai trò, bạn có thể thiết lập các quyền theo tính năng sau:

#### Quyền về phản hồi

| Quyền                               | Mô tả                                    |
| ----------------------------------- | ---------------------------------------- |
| **Download Feedback**               | Tải xuống dữ liệu phản hồi               |
| **Edit Feedback**                   | Sửa phản hồi                             |
| **Delete Feedback**                 | Xóa phản hồi                             |
| **Attach/Detach Issue in Feedback** | Liên kết/hủy liên kết issue với phản hồi |

#### Quyền về issue

| Quyền            | Mô tả     |
| ---------------- | --------- |
| **Create Issue** | Tạo issue |
| **Edit Issue**   | Sửa issue |
| **Delete Issue** | Xóa issue |

#### Quản lý dự án

| Quyền                 | Mô tả               |
| --------------------- | ------------------- |
| **Edit Project Info** | Sửa thông tin dự án |
| **Delete Project**    | Xóa dự án           |

#### Quản lý thành viên

| Quyền                     | Mô tả                     |
| ------------------------- | ------------------------- |
| **Read Project Member**   | Xem thành viên dự án      |
| **Create Project Member** | Mời thành viên dự án      |
| **Edit Project Member**   | Sửa thành viên dự án      |
| **Delete Project Member** | Xóa thành viên khỏi dự án |

#### Quản lý vai trò

| Quyền                   | Mô tả                   |
| ----------------------- | ----------------------- |
| **Read Project Role**   | Xem vai trò trong dự án |
| **Create Project Role** | Tạo vai trò trong dự án |
| **Edit Project Role**   | Sửa vai trò trong dự án |
| **Delete Project Role** | Xóa vai trò trong dự án |

#### Quản lý API key

| Quyền              | Mô tả       |
| ------------------ | ----------- |
| **Read API Key**   | Xem API key |
| **Create API Key** | Tạo API key |
| **Edit API Key**   | Sửa API key |
| **Delete API Key** | Xóa API key |

#### Issue tracker

| Quyền                  | Mô tả                  |
| ---------------------- | ---------------------- |
| **Read Issue Tracker** | Xem issue tracker      |
| **Edit Issue Tracker** | Cấu hình issue tracker |

#### Quản lý webhook

| Quyền              | Mô tả       |
| ------------------ | ----------- |
| **Read Webhook**   | Xem webhook |
| **Create Webhook** | Tạo webhook |
| **Edit Webhook**   | Sửa webhook |
| **Delete Webhook** | Xóa webhook |

#### Cài đặt AI và kênh

| Quyền                  | Mô tả          |
| ---------------------- | -------------- |
| **Read Generative AI** | Xem cài đặt AI |
| **Edit Generative AI** | Sửa cài đặt AI |

#### Cài đặt liên quan đến kênh

| Quyền                  | Mô tả                |
| ---------------------- | -------------------- |
| **Edit Channel Info**  | Sửa thông tin kênh   |
| **Delete Channel**     | Xóa kênh             |
| **Read Field**         | Xem trường           |
| **Edit Field**         | Sửa trường           |
| **Read Image Setting** | Xem cài đặt hình ảnh |
| **Edit Image Setting** | Sửa cài đặt hình ảnh |
| **Create Channel**     | Tạo kênh mới         |

### Mẹo thiết lập quyền

#### Khuyến nghị về bảo mật

- **Nguyên tắc đặc quyền tối thiểu**: Chỉ cấp những quyền tối thiểu cần cho công việc
- **Rà soát định kỳ**: Kiểm tra quyền khi nhóm thay đổi hoặc có nhân viên nghỉ việc
- **Hạn chế vai trò Admin**: Giữ số quản trị viên ở mức ít nhất có thể

### Sửa và xóa vai trò

- **Sửa**: Nhấp vào mục mong muốn trong danh sách vai trò để sửa tên và quyền
- **Xóa**: Có thể xóa vai trò không sử dụng bằng nút **Delete**

> **Lưu ý**: Luôn phải có ít nhất một vai trò Admin và không thể xóa vai trò này.

---

## Tài liệu liên quan

- [Quản lý kênh](./03-channel-management.md) - Tạo kênh và cài đặt trường
- [Quản lý phản hồi](./04-feedback-management.md) - Thu thập và phân tích phản hồi
- [Tích hợp API](/vi/developer-guide/api-integration) - Cách sử dụng API key
