---
title: Kênh
description: Tài liệu này hướng dẫn cách tạo, cấu hình và quản lý các kênh thu thập phản hồi trong ABC User Feedback, cũng như cách thiết lập trường tùy chỉnh và hình ảnh.
sidebar_position: 3
---

# Kênh

**Kênh** là đơn vị phân biệt nguồn hoặc mục đích thu thập phản hồi. Mỗi kênh có cấu trúc trường, cài đặt hình ảnh và tính năng AI riêng, cho phép cấu hình cho nhiều tình huống thu thập phản hồi khác nhau.

---

## Tổng quan về kênh

### Vai trò của kênh

Kênh có các vai trò sau:

- **Phân biệt nguồn thu thập phản hồi**: Web, ứng dụng, chăm sóc khách hàng, khảo sát, v.v.
- **Định nghĩa cấu trúc dữ liệu**: Cài đặt trường riêng cho từng kênh
- **Quản lý chính sách thu thập**: Cho phép hình ảnh, khoảng thời gian tìm kiếm, cài đặt bảo mật, v.v.
- **Cung cấp đơn vị phân tích**: Thống kê và phân tích độc lập theo từng kênh

---

## Tạo kênh

### Cách truy cập

Để tạo kênh mới:

1. **Ngay sau khi tạo dự án**: Nhấp nút **Create Channel** trên màn hình hoàn tất dự án
2. **Tạo thêm kênh**: Nhấp nút **Create Channel** trong **Settings > Channel List**

### Bước 1: Thông tin cơ bản của kênh

![channel-create-1](/img/channel/1.png)

| Mục                                | Mô tả                                                                          | Ví dụ                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| **Name**                           | Tên kênh (bắt buộc)                                                            | `Phản hồi web`, `Đánh giá ứng dụng`, `Chăm sóc khách hàng` |
| **Description**                    | Mô tả ngắn gọn về kênh (tùy chọn)                                              | `Thu thập ý kiến người dùng website`                       |
| **Maximum Feedback Search Period** | Khoảng thời gian tối đa có thể tìm kiếm phản hồi (30/90/180/365 ngày, toàn bộ) | `90 ngày`                                                  |

#### Lưu ý khi thiết lập khoảng thời gian tìm kiếm tối đa

- **Phạm vi ảnh hưởng**: Ảnh hưởng trực tiếp đến chức năng tải xuống phản hồi
- **Cách tải xuống**: Toàn bộ phản hồi trong khoảng thời gian đã đặt sẽ được tải xuống
- **Kiểm tra hiệu năng**: Nếu lượng phản hồi hằng ngày lớn, hãy thử nhiều khoảng thời gian để tìm giá trị tối ưu
- **Điều chỉnh dần**: Bắt đầu với khoảng thời gian ngắn và tăng dần khi cần

**Khi hoàn tất**: Sau khi nhập thông tin, nhấp nút **Next**.

### Bước 2: Cấu hình trường

![channel-create-2](/img/channel/2.png)

Định nghĩa cấu trúc dữ liệu cần thu thập trong kênh. Cấu hình này ảnh hưởng trực tiếp đến cấu trúc yêu cầu API và bảng phản hồi.

#### Trường mặc định của hệ thống

Các trường được tự động thêm vào mọi kênh:

| Key         | Định dạng   | Thuộc tính | Mô tả                         |
| ----------- | ----------- | ---------- | ----------------------------- |
| `id`        | number      | Read Only  | ID duy nhất của phản hồi      |
| `createdAt` | date        | Read Only  | Thời điểm tạo phản hồi        |
| `updatedAt` | date        | Read Only  | Thời điểm chỉnh sửa phản hồi  |
| `issues`    | multiSelect | Editable   | Danh sách issue được liên kết |

> Không thể xóa hoặc thay đổi các thuộc tính chính của những trường này.

#### Thêm trường tùy chỉnh

Thêm các trường phù hợp với nhu cầu nghiệp vụ thực tế.

1. Nhấp nút **Add Field**
2. Nhập thông tin trường

| Mục              | Mô tả                                            | Ví dụ                                   |
| ---------------- | ------------------------------------------------ | --------------------------------------- |
| **Key**          | Định danh duy nhất (chữ hoa/chữ thường, số, `_`) | `message`, `rating`                     |
| **Display Name** | Tên hiển thị trên giao diện                      | `Nội dung phản hồi`, `Email người dùng` |
| **Format**       | Định dạng dữ liệu (xem bảng bên dưới)            | `text`, `keyword`, `number`             |
| **Property**     | `Editable` (nhập được) / `Read Only` (chỉ xem)   | `Editable`                              |
| **Status**       | `Active` / `Inactive`                            | `Active`                                |
| **Description**  | Mô tả dễ hiểu cho các thành viên (tùy chọn)      | `Nội dung phản hồi do người dùng nhập`  |

### Các loại định dạng trường

| Định dạng     | Mô tả                       | Ví dụ sử dụng                                  | Ví dụ API                |
| ------------- | --------------------------- | ---------------------------------------------- | ------------------------ |
| `text`        | Nhập văn bản tự do          | Nội dung phản hồi, mô tả chi tiết              | `"Ứng dụng hay bị treo"` |
| `keyword`     | Từ khóa/thẻ ngắn            | Thông tin phiên bản, tên trang                 | `"v1.2.3"`               |
| `number`      | Số                          | Điểm đánh giá, tuổi, thời gian sử dụng         | `5`                      |
| `date`        | Ngày                        | Ngày xảy ra, ngày hết hạn                      | `"2024-03-01T00:00:00Z"` |
| `select`      | Chọn một giá trị            | Danh mục, mức độ ưu tiên                       | `"Yêu cầu tính năng"`    |
| `multiSelect` | Chọn nhiều giá trị          | Thẻ, tính năng liên quan                       | `["Lỗi", "UI"]`          |
| `images`      | Mảng URL hình ảnh           | Ảnh chụp màn hình, tệp đính kèm                | `["https://..."]`        |
| `aiField`     | Trường kết quả phân tích AI | Phân tích cảm xúc, tóm tắt, trích xuất từ khóa | `"Tích cực"`             |

> **Về định dạng images**: Để biết chi tiết cách thiết lập hình ảnh, hãy tham khảo tài liệu [Cài đặt hình ảnh](/vi/user-guide/settings/image-setting).
>
> **Về định dạng aiField**: Để biết cách thiết lập trường AI và cấu hình mẫu, hãy tham khảo tài liệu [Cài đặt AI](/vi/user-guide/settings/ai-setting).

### Ví dụ cấu hình trường

#### Kênh phản hồi web

| Key           | Tên hiển thị      | Định dạng | Mục đích                        |
| ------------- | ----------------- | --------- | ------------------------------- |
| `message`     | Nội dung phản hồi | text      | Ý kiến người dùng               |
| `userEmail`   | Email             | keyword   | Thông tin liên hệ (tùy chọn)    |
| `pageUrl`     | URL trang         | keyword   | Vị trí phát sinh phản hồi       |
| `category`    | Danh mục          | select    | Lỗi/Yêu cầu tính năng/Cải thiện |
| `priority`    | Mức độ ưu tiên    | select    | Cao/Trung bình/Thấp             |
| `screenshots` | Ảnh chụp màn hình | images    | Ghi lại tình huống gặp vấn đề   |

#### Kênh đánh giá ứng dụng di động

| Key          | Tên hiển thị       | Định dạng | Mục đích                 |
| ------------ | ------------------ | --------- | ------------------------ |
| `message`    | Nội dung đánh giá  | text      | Đánh giá của người dùng  |
| `rating`     | Điểm đánh giá      | number    | Đánh giá từ 1 đến 5 điểm |
| `appVersion` | Phiên bản ứng dụng | keyword   | Dùng để truy vết lỗi     |
| `deviceType` | Loại thiết bị      | select    | iOS/Android              |
| `crashLogs`  | Log sự cố          | text      | Thông tin lỗi kỹ thuật   |

### Xem trước trường

Sau khi cấu hình trường, bạn có thể xem trước màn hình nhập phản hồi thực tế bằng nút **Preview**.

Bản xem trước này khớp với cấu trúc trường cần có trong yêu cầu API.

**Khi hoàn tất**: Nhấp nút **Next** để sang bước tiếp theo.

### Bước 3: Hoàn tất tạo kênh

![create-channel-3](/img/channel/3.png)

Sau khi hoàn tất mọi bước, **màn hình tóm tắt** sẽ hiển thị:

- Thông tin kênh: Tên, mô tả, múi giờ
- Thông tin trường

---

## Quản lý trường

![field-management.png](/img/channel/field-management.png)

### Chỉnh sửa trường

Để chỉnh sửa trường hiện có, nhấp vào hàng của trường đó trong danh sách và thay đổi thông tin.

> **Lưu ý**: Không thể thay đổi `Key` và `Format` sau khi tạo. Giới hạn này nhằm đảm bảo tính nhất quán của dữ liệu.

### Xóa trường

Để đảm bảo tính toàn vẹn và nhất quán của dữ liệu, hệ thống **không cung cấp chức năng xóa trường**.

#### Cách khuyến nghị thay cho việc xóa

1. **Chuyển sang trạng thái Inactive**: Vô hiệu hóa trường để loại khỏi việc thu thập phản hồi mới
2. **Giữ nguyên dữ liệu**: Dữ liệu phản hồi đã thu thập được giữ nguyên
3. **Sử dụng bộ lọc**: Chỉ hiển thị trường Active trong danh sách để quản lý hiệu quả

#### Khi cần loại bỏ hoàn toàn

Nếu cần loại bỏ hoàn toàn một trường:

- Cân nhắc xóa toàn bộ kênh và tạo kênh mới
- Xuất dữ liệu và chuyển sang cấu trúc mới
- Trao đổi với nhóm phát triển để xử lý ở mức cơ sở dữ liệu

### Quản lý trạng thái trường

#### Chuyển đổi Active / Inactive

- **Active**: Trường được sử dụng khi thu thập phản hồi
- **Inactive**: Trường tạm thời bị vô hiệu hóa (dữ liệu vẫn được giữ)

#### Tùy chọn lọc

Bạn có thể lọc trường theo các điều kiện sau bằng các nút điều khiển phía trên:

- **Status**: `Active` / `Inactive`
- **Property**: `Editable` / `Read Only`

---

## Quản lý thông tin kênh

![channel-setting](/img/channel/channel-setting.png)

### Chỉnh sửa thông tin cơ bản của kênh

Bạn có thể chỉnh sửa thông tin cơ bản của kênh đã tạo.

#### Cách truy cập

1. **Settings > Channel List > [Chọn kênh]**
2. Nhấp tab **Channel Information**

#### Các mục có thể chỉnh sửa

| Mục                                | Chỉnh sửa | Ghi chú                         |
| ---------------------------------- | --------- | ------------------------------- |
| **Channel ID**                     | ❌ Không  | Định danh nội bộ của hệ thống   |
| **Channel Name**                   | ✅ Có     | Tên hiển thị với các thành viên |
| **Description**                    | ✅ Có     | Mục đích của kênh               |
| **Maximum Feedback Search Period** | ✅ Có     | Có thể ảnh hưởng đến hiệu năng  |

### Xóa kênh

Bạn có thể xóa các kênh không còn sử dụng.

#### Quy trình xóa

1. Nhấp nút **Delete Channel** ở cuối màn hình Channel Information
2. Nhập chính xác tên kênh trong cửa sổ xác nhận
3. Nhấp nút **Delete** để hoàn tất

#### Lưu ý khi xóa

- **Toàn bộ dữ liệu phản hồi của kênh sẽ bị xóa vĩnh viễn**
- **Không thể hoàn tác**, vì vậy nên sao lưu hoặc xuất dữ liệu trước
- Cũng nên kiểm tra các cài đặt API key liên quan

---

## Tài liệu liên quan

- [Quản lý dự án](./02-project-management.md) - Cài đặt dự án và quản lý quyền
- [Quản lý phản hồi](./04-feedback-management.md) - Phân tích và sử dụng phản hồi đã thu thập
- [Tích hợp API](/vi/developer-guide/api-integration) - Cách tích hợp với hệ thống bên ngoài
- [Tích hợp AI](/vi/user-guide/settings/ai-setting) - Cài đặt tính năng AI
