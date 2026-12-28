---
title: Issue
description: Tài liệu này hướng dẫn cách tạo, quản lý issue trong ABC User Feedback và theo dõi hiệu quả bằng chế độ xem kanban/danh sách.
sidebar_position: 5
---

# Issue

**Issue** là tính năng cốt lõi giúp quản lý có hệ thống các vấn đề hoặc điểm cần cải thiện phát hiện trong phản hồi. Tài liệu này trình bày mọi tính năng quản lý issue, từ tạo issue đến quản lý danh mục và các chế độ xem.

![issue](/img/issue/1.png)

---

## Tổng quan về issue

### Vai trò của issue

Issue được dùng cho các mục đích sau:

- **Theo dõi vấn đề**: Quản lý có hệ thống các lỗi, sự cố, vấn đề hiệu năng, v.v.
- **Quản lý yêu cầu tính năng**: Hệ thống hóa yêu cầu của người dùng và đưa vào kế hoạch phát triển
- **Xác định điểm cần cải thiện**: Tìm ra điểm cần cải thiện qua phân tích phản hồi

### Trạng thái issue

Mỗi issue có một trong các trạng thái sau:

| Trạng thái      | Mô tả          | Khi nào sử dụng                       |
| --------------- | -------------- | ------------------------------------- |
| **New**         | Mới đăng ký    | Khi issue vừa được tạo                |
| **On Review**   | Đang xem xét   | Khi người phụ trách bắt đầu xem xét   |
| **In Progress** | Đang thực hiện | Trong quá trình xử lý thực tế         |
| **Resolved**    | Đã giải quyết  | Vấn đề đã được giải quyết và hoàn tất |
| **On Hold**     | Tạm hoãn       | Chờ thêm thông tin hoặc hoãn lại      |

---

## Tạo, sửa và xóa issue

### Cách tạo issue

Có hai cách tạo issue.

#### 1. Tạo issue từ phản hồi (khuyến nghị)

Đây là cách phổ biến nhất, tạo issue dựa trên một phản hồi cụ thể.

1. Nhấp vào phản hồi trong tab **Feedback** để mở chế độ xem chi tiết
2. Nhấp **nút `+`** ở mục **Issue** trong bảng chi tiết bên phải
3. Nhập tên issue rồi nhấn **Enter** hoặc nhấp tùy chọn **Create**

#### 2. Tạo trực tiếp từ danh sách issue

1. Nhấp tab **Issue** ở menu trên cùng
2. Nhấp nút **+ Create Issue** ở góc trên bên trái
3. Nhập thông tin trong hộp thoại tạo issue:

| Mục             | Mô tả                              | Bắt buộc | Ví dụ                            |
| --------------- | ---------------------------------- | -------- | -------------------------------- |
| **Title**       | Tiêu đề issue                      | Bắt buộc | `Nút đăng nhập không hoạt động`  |
| **Description** | Mô tả chi tiết                     | Tùy chọn | `Xảy ra trên trình duyệt cụ thể` |
| **Category**    | Phân loại issue                    | Tùy chọn | `Lỗi`                            |
| **Status**      | Trạng thái ban đầu (mặc định: New) | Tùy chọn | `New`                            |

### Sửa issue

Bạn có thể sửa thông tin của issue đã tạo.

#### Cách sửa

1. Nhấp vào issue cần sửa trong danh sách
2. Nhấp nút **Edit** trong bảng **Issue Details** mở ra ở bên phải
3. Ở chế độ chỉnh sửa, bạn có thể sửa các mục sau:

#### Các mục có thể chỉnh sửa

| Mục             | Chỉnh sửa | Mô tả                                            |
| --------------- | --------- | ------------------------------------------------ |
| **Title**       | ✅ Có     | Tiêu đề issue                                    |
| **Description** | ✅ Có     | Mô tả chi tiết                                   |
| **Category**    | ✅ Có     | Phân loại issue (chọn trong danh sách thả xuống) |
| **Status**      | ✅ Có     | Trạng thái tiến độ hiện tại                      |
| **Ticket**      | ✅ Có     | Số ticket trên issue tracker bên ngoài           |
| **ID**          | ❌ Không  | Hệ thống tự động tạo                             |
| **Created**     | ❌ Không  | Ngày giờ tạo                                     |

#### Lưu và hủy

- Nút **Save**: Lưu thay đổi và thoát chế độ chỉnh sửa
- Nút **Cancel**: Hủy thay đổi và trở về trạng thái ban đầu

### Tích hợp issue tracker bên ngoài

Khi đã cấu hình tích hợp với issue tracker bên ngoài (Jira, v.v.), bạn có thể liên kết ticket bên ngoài với issue.

#### Cách liên kết ticket

1. Nhập số ticket bên ngoài vào trường **Ticket** trong bảng chi tiết issue
2. Số đã nhập tự động chuyển thành liên kết đến hệ thống bên ngoài

> **Lưu ý**: Cần cấu hình trước tích hợp issue tracker bên ngoài trong **Settings > Issue Tracker Management**.

### Xóa issue

Bạn có thể xóa các issue không còn cần thiết.

#### Cách xóa

1. Nhấp nút **Delete** trong bảng chi tiết issue

2. Đồng ý xóa trong hộp thoại xác nhận

#### Lưu ý khi xóa

- **Không thể khôi phục**: Issue đã xóa không thể khôi phục
- **Liên kết phản hồi bị gỡ**: Liên kết issue trong các phản hồi liên quan bị gỡ bỏ
- **Ảnh hưởng đến thống kê**: Dữ liệu bị loại khỏi thống kê issue trên dashboard

---

## Chế độ xem kanban

Chế độ xem kanban chia issue thành các cột theo trạng thái để quản lý trực quan.

![issue-kanban](/img/issue/2.png)

### Truy cập chế độ xem kanban

1. Nhấp tab **Issue** ở menu trên cùng
2. Chọn chế độ xem **Kanban** ở góc trên bên phải

### Cấu trúc bảng kanban

Các cột được sắp theo từng trạng thái và issue hiển thị dưới dạng thẻ.

#### Cấu trúc cột kanban

| Cột             | Thông tin hiển thị   | Hiển thị số thẻ |
| --------------- | -------------------- | --------------- |
| **New**         | Issue mới đăng ký    | Số ở đầu cột    |
| **On Review**   | Issue đang xem xét   | Số ở đầu cột    |
| **In Progress** | Issue đang thực hiện | Số ở đầu cột    |
| **Resolved**    | Issue đã giải quyết  | Số ở đầu cột    |
| **On Hold**     | Issue đang tạm hoãn  | Số ở đầu cột    |

#### Thông tin trên thẻ issue

Mỗi thẻ issue hiển thị các thông tin sau:

- **Tiêu đề issue**: Nhấp để mở chế độ xem chi tiết
- **Số phản hồi**: Số phản hồi được liên kết (có biểu tượng 📝)
- **Danh mục**: Hiển thị ở cuối thẻ nếu đã thiết lập
- **Ticket bên ngoài**: Hiển thị số ticket nếu đã liên kết

### Thay đổi trạng thái bằng kéo thả

Đây là tính năng cốt lõi của chế độ xem kanban: bạn có thể thay đổi trạng thái bằng cách kéo thẻ issue sang cột khác.

#### Cách sử dụng

1. Nhấp và kéo thẻ issue bằng chuột
2. Di chuyển đến cột trạng thái mong muốn
3. Thả chuột để tự động thay đổi trạng thái

### Lọc trong chế độ xem kanban

Bạn có thể chỉ hiển thị các issue khớp điều kiện cụ thể bằng chức năng lọc ở phía trên.

#### Các bộ lọc có sẵn

1. Bộ lọc **Date**: Chỉ hiển thị issue được tạo trong khoảng thời gian cụ thể
2. Nút **Filter**: Thiết lập điều kiện lọc nâng cao

#### Ví dụ điều kiện lọc

| Loại bộ lọc  | Ví dụ điều kiện        | Trường hợp sử dụng                 |
| ------------ | ---------------------- | ---------------------------------- |
| **Category** | Category = "Lỗi"       | Chỉ xem các issue về lỗi           |
| **Title**    | Title chứa "Đăng nhập" | Tìm issue liên quan đến đăng nhập  |
| **Created**  | Created >= 2024-03-01  | Issue được tạo sau một ngày cụ thể |
| **Status**   | Status != "Resolved"   | Chỉ hiển thị issue chưa giải quyết |

### Sắp xếp trong chế độ xem kanban

Bạn có thể thay đổi thứ tự sắp xếp thẻ issue trong từng cột.

#### Tùy chọn sắp xếp

- **Created Date ↓**: Mới nhất trước
- **Created Date ↑**: Cũ nhất trước
- **Feedback Count ↓**: Nhiều phản hồi liên kết nhất trước

---

## Chế độ xem danh sách

Chế độ xem danh sách hiển thị issue dưới dạng bảng, được nhóm theo danh mục.

### Truy cập chế độ xem danh sách

1. Nhấp tab **Issue** ở menu trên cùng
2. Chọn chế độ xem **List** ở góc trên bên phải

### Cấu trúc chế độ xem danh sách

Các issue nhóm theo danh mục được hiển thị phân cấp.

#### Nhóm danh mục

Mỗi danh mục hiển thị thành một nhóm có thể thu gọn/mở rộng:

- **Tiêu đề nhóm**: Tên danh mục và số issue trong nhóm
- **Mũi tên thu gọn/mở rộng**: Hiện/ẩn nội dung nhóm
- **"No Category"**: Các issue chưa được gán danh mục

### Lọc trong chế độ xem danh sách

Cung cấp chức năng lọc giống chế độ xem kanban.

#### Cách áp dụng bộ lọc

1. Nhấp nút **Date** hoặc **Filter** ở phía trên
2. Thiết lập điều kiện mong muốn
3. Kết quả lọc hiển thị theo nhóm danh mục

#### Xử lý danh mục trống

Danh mục không có issue nào trong kết quả lọc sẽ tự động bị ẩn.

### Sắp xếp trong chế độ xem danh sách

Bạn có thể sắp xếp bằng cách nhấp vào tiêu đề từng cột.

#### Cách hoạt động

- **Nhấp lần đầu**: Sắp xếp tăng dần ↑
- **Nhấp lần hai**: Sắp xếp giảm dần ↓

#### Nội dung sắp xếp

| Tiêu chí sắp xếp     | Trường hợp sử dụng             |
| -------------------- | ------------------------------ |
| **Created ↓**        | Xem issue mới nhất trước       |
| **Feedback Count ↓** | Ưu tiên issue có ảnh hưởng lớn |
| **Status**           | Xem theo nhóm trạng thái       |

---

## Danh mục issue

Danh mục issue giúp phân loại và quản lý issue một cách có hệ thống.

### Mục đích của danh mục

- **Phân loại issue**: Phân biệt lỗi, yêu cầu tính năng, cải thiện, v.v.
- **Dễ phân tích**: Phân tích tình hình phát sinh issue theo danh mục

### Ví dụ danh mục cơ bản

Các danh mục thường dùng:

| Danh mục              | Mô tả                             | Ưu tiên    | Nhóm phụ trách (ví dụ) |
| --------------------- | --------------------------------- | ---------- | ---------------------- |
| **Lỗi**               | Chức năng hoạt động sai, sự cố    | Cao        | Nhóm phát triển        |
| **Yêu cầu tính năng** | Yêu cầu thêm tính năng mới        | Trung bình | Nhóm kế hoạch          |
| **Cải thiện**         | Nâng cấp tính năng hiện có        | Trung bình | Nhóm UX                |
| **Hiệu năng**         | Vấn đề về tốc độ, độ ổn định      | Cao        | Nhóm hạ tầng           |
| **UI/UX**             | Vấn đề về giao diện người dùng    | Thấp       | Nhóm thiết kế          |
| **Tài liệu**          | Liên quan đến trợ giúp, hướng dẫn | Thấp       | Nhóm tài liệu kỹ thuật |

### Quản lý danh mục

#### Thêm danh mục

Bạn có thể thêm danh mục mới trong bảng chi tiết issue:

1. Nhấp nút **Add** ở trường **Category** trong bảng chi tiết issue
2. Nhập tên danh mục mới
3. Nhấn **Enter** hoặc nhấp nút xác nhận

#### Gán danh mục

Bạn có thể gán hoặc thay đổi danh mục của issue hiện có:

1. Nhấp nút **Edit** trong bảng chi tiết issue
2. Chọn danh mục mong muốn trong danh sách thả xuống **Category**
3. Lưu thay đổi bằng nút **Save**

### Quản lý issue theo danh mục

#### Xem theo danh mục trong chế độ xem danh sách

Trong chế độ xem danh sách, bạn có thể xem nhanh các issue nhóm theo danh mục:

- **Số issue theo danh mục**: Số issue hiển thị ở tiêu đề mỗi nhóm
- **Thu gọn/mở rộng nhóm**: Chỉ xem những danh mục cần thiết
- **Nhóm "No Category"**: Quản lý riêng các issue chưa phân loại

#### Lọc theo danh mục

Khi chỉ muốn xem issue của một danh mục cụ thể:

1. Nhấp nút **Filter**
2. Thêm điều kiện **Category**
3. Chọn danh mục mong muốn

---

## Tài liệu liên quan

- [Quản lý phản hồi](./04-feedback-management.md) - Cách tạo và liên kết issue từ phản hồi
- [Tích hợp issue tracker](/vi/user-guide/settings/issue-tracker-management) - Cài đặt tích hợp với công cụ bên ngoài
- [Quản lý dự án](./02-project-management.md) - Tổ chức nhóm và quản lý quyền
