---
title: Bắt đầu sử dụng
description: Tài liệu này hướng dẫn cách khởi động hệ thống sau khi cài đặt ABC User Feedback, từ thiết lập ban đầu đến thu thập phản hồi đầu tiên.
sidebar_position: 1
---

# Bắt đầu sử dụng

Sau khi cài đặt ABC User Feedback lần đầu, bạn cần thiết lập ban đầu để sử dụng hệ thống. Tài liệu này hướng dẫn từng bước, từ tạo tenant đến thu thập phản hồi đầu tiên.

---

## Tổng quan thiết lập ban đầu

Để bắt đầu với ABC User Feedback, hãy thực hiện lần lượt các bước sau:

1. **Tạo tenant và tài khoản quản trị viên**
2. **Đăng nhập lần đầu và thiết lập hồ sơ**
3. **Tạo dự án**
4. **Tạo kênh và cấu hình trường**
5. **Tạo API key**
6. **Thử thu thập phản hồi đầu tiên**

---

## Truy cập hệ thống

Nếu chưa cài đặt ABC User Feedback, trước tiên hãy [cài đặt bằng image trên Docker Hub](/vi/developer-guide/installation/docker-hub-images).

Sau khi cài đặt xong, truy cập ABC User Feedback bằng trình duyệt web:

```
http://localhost:3000
```

> Nếu đã thay đổi cổng hoặc tên miền, hãy nhập địa chỉ theo cấu hình của bạn.

---

## Tạo tenant và tài khoản quản trị viên

![member-register.png](/img/tenant.png)

Khi truy cập hệ thống lần đầu, màn hình **tạo tenant và đăng ký tài khoản quản trị viên** sẽ hiển thị.

### Bước 1: Nhập thông tin tenant

Đặt tên cho tenant.

Sau khi nhập tên tenant, nhấp nút **Next**.

> Tên tenant này sẽ hiển thị trên giao diện đăng nhập.

### Bước 2: Tạo tài khoản quản trị viên

Tạo tài khoản quản trị viên đầu tiên của hệ thống.

1. Nhập email của tài khoản quản trị viên và nhấp nút **Request Code**.
2. Kiểm tra mã xác thực trong hộp thư và nhập mã
3. Nhấp nút **Verify**
4. Sau khi xác minh xong, đặt mật khẩu.

:::info Yêu cầu về mật khẩu

- **Ít nhất 8 ký tự**
- **Có chữ cái** (A–Z, a–z)
- **Có ký tự đặc biệt** (ví dụ: `@`, `#`, `!`)
- **Không có ký tự lặp liên tiếp** (ví dụ: `aa`, `11`)

> **Ví dụ**: ✅ `MyCompany2024!`, ❌ `12345678`, `password`

:::

Sau khi tạo xong tenant và tài khoản quản trị viên, màn hình xác nhận sẽ hiển thị.

**Bước tiếp theo**: Nhấp nút **Confirm** để chuyển đến màn hình đăng nhập.

---

## Đăng nhập

Đăng nhập lần đầu bằng tài khoản quản trị viên vừa tạo.

1. **Email**: Nhập email quản trị viên đã đăng ký
2. **Password**: Nhập mật khẩu đã đặt
3. Nhấp nút **Sign In**

---

## Tạo dự án đầu tiên

Sau khi đăng nhập, trình hướng dẫn tạo dự án sẽ tự động bắt đầu.

### Hiểu cấu trúc hệ thống

ABC User Feedback có cấu trúc phân cấp như sau:

```
Tenant (Tổ chức)
 └── Dự án (Đơn vị sản phẩm/dịch vụ)
     └── Kênh (Nguồn thu thập phản hồi)
```

### Bước 1: Thông tin cơ bản của dự án

| Mục             | Mô tả                                                    | Ví dụ                                       |
| --------------- | -------------------------------------------------------- | ------------------------------------------- |
| **Name**        | Tên dự án                                                | `Ứng dụng di động`, `Dịch vụ web`           |
| **Description** | Mô tả dự án (tùy chọn)                                   | `Thu thập và phân tích phản hồi khách hàng` |
| **Time Zone**   | Múi giờ tham chiếu (ảnh hưởng đến dashboard và thống kê) | `Asia/Seoul`                                |

**Khi hoàn tất**: Sau khi nhập thông tin, nhấp nút **Next**.

### Bước 2: Mời thành viên (tùy chọn)

Ở bước này, bạn có thể mời thành viên vào dự án. Bạn có thể bỏ qua và thêm thành viên bất cứ lúc nào sau đó.

### Bước 3: Tạo API key (tùy chọn)

Bạn có thể tạo trước API key để tích hợp với hệ thống bên ngoài.

### Hoàn tất tạo dự án

Sau khi nhập đủ thông tin, dự án sẽ được tạo.

**Chọn bước tiếp theo**:

- **Create Channel**: Tạo kênh ngay để bắt đầu thu thập phản hồi
- **Skip for Now**: Tạo kênh sau

---

## Tạo kênh đầu tiên

Sau khi tạo dự án, bạn cần tạo **kênh** để thực sự thu thập phản hồi.

### Hiểu khái niệm kênh

Kênh đại diện cho một **nguồn thu thập phản hồi**:

- Biểu mẫu liên hệ trên website
- Phản hồi trong ứng dụng di động
- VoC từ bộ phận chăm sóc khách hàng
- Câu trả lời khảo sát

### Bước 1: Thông tin cơ bản của kênh

| Mục                                | Mô tả                                                                   | Ví dụ                               |
| ---------------------------------- | ----------------------------------------------------------------------- | ----------------------------------- |
| **Name**                           | Tên kênh                                                                | `Phản hồi web`, `Đánh giá ứng dụng` |
| **Description**                    | Mô tả kênh (tùy chọn)                                                   | `Ý kiến người dùng website`         |
| **Maximum Feedback Search Period** | Khoảng thời gian có thể tìm kiếm phản hồi (30/90/180/365 ngày, toàn bộ) | `90 ngày`                           |

**Khi hoàn tất**: Sau khi nhập thông tin, nhấp nút **Next**.

### Bước 2: Cấu hình trường

Định nghĩa cấu trúc dữ liệu cần thu thập trong kênh.

#### Trường mặc định

Các trường do hệ thống tự động tạo:

| Tên trường  | Định dạng   | Thuộc tính | Mô tả                         |
| ----------- | ----------- | ---------- | ----------------------------- |
| `id`        | number      | Read Only  | ID duy nhất của phản hồi      |
| `createdAt` | date        | Read Only  | Thời điểm tạo                 |
| `updatedAt` | date        | Read Only  | Thời điểm chỉnh sửa           |
| `issues`    | multiSelect | Editable   | Danh sách issue được liên kết |

#### Thêm trường tùy chỉnh

Thêm trường tùy chỉnh để thu thập phản hồi thực tế:

1. Nhấp nút **Add Field**
2. Nhập thông tin trường:

| Mục              | Mô tả                                                               | Ví dụ                                                                      |
| ---------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Key**          | Định danh duy nhất (chữ hoa/chữ thường, số, `_`)                    | `message`, `rating`                                                        |
| **Display Name** | Tên hiển thị trên giao diện                                         | `Nội dung phản hồi`                                                        |
| **Format**       | Định dạng dữ liệu                                                   | `text`,`keyword`,`number`,`date`,`select`,`multiSelect`,`images`,`aiField` |
| **Property**     | `Editable` (sửa được trên giao diện) / `Read Only` (không sửa được) | `Editable`                                                                 |
| **Status**       | `Active` / `Inactive`                                               | `Active`                                                                   |

#### Cấu hình trường khuyến nghị

Với kênh đầu tiên, bạn nên thêm các trường sau:

| Key         | Tên hiển thị      | Định dạng | Mô tả                        |
| ----------- | ----------------- | --------- | ---------------------------- |
| `message`   | Nội dung phản hồi | text      | Phản hồi của người dùng      |
| `userEmail` | Email người dùng  | keyword   | Thông tin liên hệ (tùy chọn) |
| `rating`    | Mức độ hài lòng   | number    | Đánh giá từ 1 đến 5 điểm     |

### Xem trước trường

Sau khi cấu hình trường, bạn có thể xem trước màn hình nhập phản hồi bằng nút **Preview**.

**Khi hoàn tất**: Nhấp nút **Complete** để hoàn tất tạo kênh.

### Hoàn tất tạo kênh

**Bước tiếp theo**: Nhấp nút **Start** để bắt đầu thu thập phản hồi.

---

## Thử thu thập phản hồi đầu tiên

Sau khi tạo kênh, bạn có thể thu thập phản hồi thực tế.

### Đăng ký phản hồi qua API

Hãy đăng ký phản hồi đầu tiên bằng API key đã tạo.

#### Ví dụ yêu cầu API

```bash
curl -X POST http://localhost:4000/api/projects/1/channels/1/feedbacks \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: YOUR_API_KEY" \
  -d '{
    "message": "Ứng dụng chạy chậm",
    "userEmail": "user@example.com",
    "rating": 3
  }'
```

> Thay `YOUR_API_KEY` bằng API key thực tế đã tạo ở trên.

#### Kiểm tra kết quả trả về

Nếu yêu cầu API thành công, bạn sẽ nhận được kết quả sau:

```json
{
  "id": 1
}
```

### Kiểm tra phản hồi

Hãy kiểm tra phản hồi vừa đăng ký trên giao diện web.

1. Nhấp tab **Feedback** ở menu trên cùng
2. Kiểm tra phản hồi đã đăng ký trong danh sách
3. Nhấp vào phản hồi để xem thông tin chi tiết

### Tạo issue đầu tiên

Hãy tạo một issue từ phản hồi này.

1. Trong màn hình chi tiết phản hồi, nhấp **nút `+`** ở mục **Issue**
2. Nhập tên issue rồi nhấn **Enter** hoặc nhấp nút **Create**
3. Kiểm tra issue vừa tạo

## Bước tiếp theo

Bạn đã hoàn tất thiết lập cơ bản và thu thập phản hồi đầu tiên!

## Tài liệu liên quan

- [Tích hợp API](/vi/developer-guide/api-integration) - Hướng dẫn chi tiết cách sử dụng API
