---
title: Phản hồi
description: Tài liệu này hướng dẫn cách tạo, xem, phân tích và quản lý phản hồi trong ABC User Feedback.
sidebar_position: 4
---

# Phản hồi

Phản hồi là dữ liệu cốt lõi của ABC User Feedback. Tài liệu này trình bày mọi tính năng liên quan đến phản hồi, từ tạo đến phân tích và quản lý.

![feedback](/img/feedback/0.png)

---

## Tạo phản hồi

Phản hồi chủ yếu được tạo từ hệ thống bên ngoài (website, ứng dụng di động, tích hợp API), nhưng quản trị viên cũng có thể tạo trực tiếp.

### Tạo phản hồi qua API

Đây là cách tạo phản hồi phổ biến nhất.

#### Cấu trúc yêu cầu API cơ bản

```bash
curl -X POST http://your-domain.com/api/v1/projects/{projectId}/channels/{channelId}/feedbacks \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "message": "Nội dung phản hồi của người dùng",
    "userEmail": "user@example.com",
    "category": "Báo lỗi"
  }'
```

#### Ví dụ yêu cầu theo trường của kênh

Cấu trúc yêu cầu thay đổi tùy theo cài đặt trường của từng kênh:

**Ví dụ kênh phản hồi web**:

```json
{
  "message": "Nút đăng nhập không hoạt động",
  "userEmail": "user@company.com",
  "pageUrl": "https://example.com/login",
  "category": "Lỗi",
  "priority": "Cao",
  "browserInfo": "Chrome 119.0.0"
}
```

**Ví dụ kênh ứng dụng di động**:

```json
{
  "message": "Ứng dụng hay bị treo",
  "rating": 2,
  "appVersion": "v2.1.3",
  "deviceType": "iOS",
  "crashLogs": "Exception in thread main..."
}
```

#### Phản hồi có hình ảnh

Khi sử dụng URL hình ảnh:

```json
{
  "message": "Màn hình hiển thị bị vỡ",
  "userEmail": "user@example.com",
  "images": [
    "https://cdn.example.com/screenshot1.png",
    "https://cdn.example.com/screenshot2.png"
  ]
}
```

### Kiểm tra phản hồi đã tạo

Phản hồi đã tạo hiển thị ngay trong danh sách phản hồi.

---

## Truy cập danh sách phản hồi

Truy cập danh sách phản hồi để xem và quản lý các phản hồi đã tạo.

### Cách truy cập

1. Chọn **dự án** mong muốn ở thanh bên trái
2. Nhấp **kênh** mong muốn trong danh sách kênh phía dưới
3. Chọn tab **Feedback** ở menu trên cùng

### Cấu trúc bảng phản hồi

Danh sách phản hồi hiển thị dưới dạng bảng với cấu trúc cơ bản như sau:

| Loại cột          | Mô tả                                 | Ví dụ                        |
| ----------------- | ------------------------------------- | ---------------------------- |
| **Cột mặc định**  | Hiển thị ở mọi kênh                   | ID, Created, Updated, Issue  |
| **Cột tùy chỉnh** | Hiển thị theo cài đặt trường của kênh | Message, UserEmail, Category |

---

## Lọc, sắp xếp và tùy chọn hiển thị

Hệ thống cung cấp nhiều công cụ để nhanh chóng tìm thông tin mong muốn trong lượng lớn dữ liệu phản hồi.

![feedback-option](/img/feedback/1.png)

### Lọc theo ngày

Bạn có thể đặt khoảng thời gian cần xem bằng nút **Date** ở phía trên.

#### Các khoảng thời gian có sẵn

| Tùy chọn         | Mô tả                                | Trường hợp sử dụng                |
| ---------------- | ------------------------------------ | --------------------------------- |
| **Today**        | Phản hồi đăng ký hôm nay             | Theo dõi theo thời gian thực      |
| **Yesterday**    | Phản hồi của ngày hôm trước          | Rà soát hằng ngày                 |
| **Last 7 Days**  | Dữ liệu 1 tuần gần nhất              | Phân tích theo tuần               |
| **Last 30 Days** | Dữ liệu 1 tháng gần nhất             | Phân tích xu hướng theo tháng     |
| **Custom**       | Tự đặt ngày bắt đầu và ngày kết thúc | Phân tích khoảng thời gian cụ thể |

### Bộ lọc

Nhấp nút **Filter** để lọc phản hồi theo nhiều điều kiện.

![feedback-filter](/img/feedback/2.png)

#### Cấu trúc bộ lọc

```
Where: Điều kiện đầu tiên
And: Phản hồi thỏa mãn mọi điều kiện
Or: Phản hồi thỏa mãn ít nhất một điều kiện
```

> **Lưu ý**: Không thể kết hợp `And` và `Or` cùng lúc.

#### Tùy chọn lọc theo loại trường

| Loại trường     | Toán tử có thể dùng                                  | Ví dụ                                 |
| --------------- | ---------------------------------------------------- | ------------------------------------- |
| **text**        | Contains (khớp một phần)                             | message chứa "lỗi"                    |
| **keyword**     | Is (khớp chính xác)                                  | category là "Yêu cầu tính năng"       |
| **number**      | Is (khớp chính xác)                                  | rating == 3                           |
| **select**      | Is (khớp chính xác)                                  |                                       |
| **multiSelect** | Is (khớp chính xác), Contains (khớp một phần)        |                                       |
| **aiField**     | Contains (khớp một phần)                             |                                       |
| **date**        | Is (khớp chính xác), Between (khớp khoảng thời gian) | created nằm trong khoảng ngày đã chọn |

#### Ví dụ sử dụng bộ lọc

**Tìm kiếm nâng cao với danh mục nhiều lựa chọn**:

```
Where: category contains "Lỗi"
And: priority is "Cao"
```

**Tìm phản hồi liên kết với một trong nhiều issue**:

```
Where: issues contains "Lỗi đăng nhập"
Or: issues contains "Cải thiện UI"
```

**Tìm phản hồi 4 điểm trong một danh mục cụ thể**:

```
Where: category is "Yêu cầu tính năng"
And: rating is 4
```

### Sắp xếp

Nhấp vào tiêu đề cột trong bảng để sắp xếp theo cột đó. Tính năng này áp dụng cho cột Created và Updated.

### Tùy chọn hiển thị

Bạn có thể điều chỉnh cách hiển thị danh sách phản hồi theo nhu cầu.

#### Mở rộng nội dung (Expand)

Nhấp nút **Expand** để xem trước nội dung chi tiết của từng phản hồi ngay trong bảng.

**Cách dùng**:

- Kiểm tra nội dung chính mà không cần mở bảng chi tiết
- Duyệt nhanh qua nhiều phản hồi
- Xem toàn bộ nội dung của trường văn bản dài

#### Hiện/ẩn cột

Bạn có thể chọn cột cần hiển thị bằng nút **View** phía trên bảng.

**Đặc điểm**:

- **Cột bắt buộc**: ID, Created luôn hiển thị (không thể ẩn)
- **Cột tùy chọn**: Có thể hiện/ẩn từng trường tùy chỉnh
- **Tối ưu màn hình**: Chỉ hiển thị thông tin cần thiết để tận dụng không gian màn hình

**Mẹo sử dụng**:

```
Để giám sát: Chỉ hiển thị ID, Created, Message
Để phân tích: Hiển thị mọi trường tùy chỉnh
Để rà soát: Hiển thị Message, Category, Priority
```

## Xem, sửa và xóa phản hồi

Bạn có thể xem thông tin chi tiết của từng phản hồi, sửa hoặc xóa khi cần.

### Xem chi tiết phản hồi

#### Cách truy cập

Nhấp vào một **hàng** trong bảng phản hồi để mở bảng chi tiết ở bên phải.

![feedback-detail](/img/feedback/3.png)

### Cấu trúc bảng chi tiết

Bảng chi tiết gồm các phần sau:

#### 1. Khu vực thông tin cơ bản

- **ID phản hồi**: Số định danh duy nhất
- **Thời điểm tạo**: Ngày giờ đăng ký ban đầu
- **Thời điểm chỉnh sửa**: Ngày giờ thay đổi gần nhất
- **Issue**: Các issue đã gắn thẻ

#### 2. Khu vực trường tùy chỉnh

Hiển thị toàn bộ trường tùy chỉnh đã thiết lập trong kênh.

### Sửa phản hồi

#### Chuyển sang chế độ chỉnh sửa

Nhấp nút **Edit** trong bảng chi tiết để chuyển sang chế độ chỉnh sửa.

#### Các mục có thể chỉnh sửa

| Mục                  | Chỉnh sửa | Ghi chú                                                                      |
| -------------------- | --------- | ---------------------------------------------------------------------------- |
| **Trường mặc định**  | ❌ Không  | ID, ngày tạo, v.v.                                                           |
| **Trường tùy chỉnh** | ✅ Có     | Tùy theo Property trong cài đặt trường, không thể sửa nếu Status là Inactive |

#### Hoàn tất chỉnh sửa

1. Sửa các thông tin cần thiết
2. Nhấp nút **Save**
3. Thay đổi được áp dụng ngay và thời gian "Updated" được cập nhật

### Quản lý liên kết issue

#### Tạo issue mới

1. Nhấp **nút +** trong cột issue
2. Nhập tên issue và nhấp tùy chọn **Create**

#### Liên kết issue hiện có

1. Nhấp **nút +** trong mục issue
2. Nhập tên issue cần liên kết
3. Chọn issue cần liên kết trong danh sách thả xuống

#### Hủy liên kết issue

1. Nhấp **nút +** trong mục issue
2. Chọn issue cần hủy liên kết

### Xóa phản hồi

#### Xóa một phản hồi

1. Nhấp nút **Delete Feedback** ở cuối bảng chi tiết
2. Đồng ý xóa trong hộp thoại xác nhận

#### Xóa nhiều phản hồi

1. Chọn nhiều phản hồi bằng **hộp kiểm** trong danh sách
2. Nhấp nút **Delete Selected** xuất hiện ở phía trên
3. Xác nhận xóa hàng loạt

#### Lưu ý khi xóa

- **Không thể khôi phục**: Phản hồi đã xóa không thể khôi phục
- **Liên kết issue bị gỡ**: Issue liên kết vẫn còn, nhưng liên kết bị gỡ bỏ
- **Ảnh hưởng đến thống kê**: Dữ liệu bị loại khỏi thống kê trên dashboard

---

## Tải xuống phản hồi

Bạn có thể xuất dữ liệu phản hồi đã thu thập ở nhiều định dạng để phân tích hoặc sao lưu.

### Cách tải xuống

#### Tải xuống toàn bộ phản hồi

1. Nhấp nút **Export** phía trên danh sách phản hồi

#### Tải xuống phản hồi đã lọc

1. Áp dụng bộ lọc với điều kiện mong muốn
2. Nhấp nút **Export** để chỉ tải xuống dữ liệu khớp với bộ lọc hiện tại

#### Tải xuống phản hồi đã chọn

1. Chọn các phản hồi cụ thể bằng hộp kiểm
2. Nhấp nút **Export Selected**

### Chọn định dạng tải xuống

Khi nhấp nút Export, bạn có thể chọn định dạng tải xuống.

#### Định dạng được hỗ trợ

| Định dạng | Phần mở rộng | Ưu điểm                                | Trường hợp nên dùng                 |
| --------- | ------------ | -------------------------------------- | ----------------------------------- |
| **CSV**   | `.csv`       | Nhẹ và tương thích cao                 | Phân tích bằng Excel, Google Sheets |
| **Excel** | `.xlsx`      | Giữ định dạng, hỗ trợ nhiều trang tính | Phân tích chi tiết, lập báo cáo     |

---

## Tài liệu liên quan

- [Quản lý kênh](./03-channel-management.md) - Cài đặt kênh và trường để thu thập phản hồi
- [Quản lý issue](./05-issue-management.md) - Tạo và quản lý issue từ phản hồi
- [Tích hợp API](/vi/developer-guide/api-integration) - Cách gửi phản hồi từ hệ thống bên ngoài
