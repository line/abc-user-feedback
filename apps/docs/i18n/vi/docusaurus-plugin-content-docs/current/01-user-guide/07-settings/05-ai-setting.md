---
sidebar_position: 5
title: 'Cài đặt AI'
description: 'Tài liệu này hướng dẫn các cài đặt cơ bản và cách tích hợp để sử dụng tính năng AI tạo sinh.'
---

# Cài đặt AI

Để sử dụng **tính năng AI tạo sinh** trong ABC User Feedback, trước tiên bạn phải thiết lập tích hợp với một nhà cung cấp AI.  
Sau khi hoàn tất cài đặt AI, bạn có thể sử dụng các tính năng như **mẫu trường AI**, **đề xuất issue bằng AI** và **theo dõi mức sử dụng AI**.

---

## Cách truy cập

1. Nhấp **Settings** ở menu trên cùng
2. Chọn **Generative AI Integration** ở menu bên trái
3. Nhấp **AI Setting** trong các tab phía trên

---

## Chọn và thiết lập nhà cung cấp AI

![ai-setting.png](/img/ai/ai-setting.png)

### 1. Chọn nhà cung cấp

Chọn một trong các nhà cung cấp AI hiện được hỗ trợ: OpenAI, Google Gemini.

### 2. Nhập API key

Nhập API key do nhà cung cấp AI đã chọn cấp.

### 3. Thiết lập Base URL (tùy chọn)

Trong đa số trường hợp, **hãy để trống** và giá trị mặc định sẽ được tự động sử dụng.

Chỉ nhập khi dùng endpoint đặc biệt hoặc máy chủ proxy.

### 4. Thiết lập system prompt (tùy chọn)

Bạn có thể đặt **chỉ dẫn cơ bản** để AI tham chiếu khi xử lý mọi yêu cầu.

Hãy dùng khi tổ chức có văn phong riêng hoặc yêu cầu đặc biệt.

### 5. Lưu cài đặt

Sau khi nhập đủ thông tin, nhấp nút **Save** ở góc trên bên phải.

---

## Theo dõi mức sử dụng AI

![ai-usage.png](/img/ai/ai-usage.png)

Bạn có thể theo dõi mức sử dụng và chi phí của tính năng AI trong tab **AI Usage**.

### Dashboard mức sử dụng

Các thông tin có thể kiểm tra:

- **Số lần gọi API theo ngày/tháng**
- **Lượng token sử dụng** (tách riêng đầu vào/đầu ra)
- **Phân bố sử dụng theo tính năng** (trường AI so với đề xuất issue)

---

## Quản lý mẫu trường AI

![ai-field-template.png](/img/ai/ai-field-template.png)

Sau khi hoàn tất cài đặt AI, bạn có thể quản lý các mẫu tự động phân tích phản hồi trong tab **AI Field Template**.

### Mẫu mặc định

Các mẫu mặc định do hệ thống cung cấp:

| Mẫu                    | Mô tả                                           | Ví dụ sử dụng                              |
| ---------------------- | ----------------------------------------------- | ------------------------------------------ |
| **Feedback Summary**   | Tóm tắt phản hồi trong một câu                  | Nắm ý chính của phản hồi dài               |
| **Sentiment Analysis** | Phân tích cảm xúc (tích cực/tiêu cực/trung lập) | Phân tích xu hướng hài lòng của khách hàng |
| **Translation**        | Dịch phản hồi sang tiếng Anh                    | Phân tích tập trung phản hồi đa ngôn ngữ   |
| **Keyword Extraction** | Trích xuất 2-3 từ khóa chính                    | Tự động gắn thẻ danh mục issue             |

### Tạo mẫu tùy chỉnh

![ai-field-template-create.png](/img/ai/ai-field-template-create.png)

1. Nhấp thẻ **Create New**
2. Nhập thông tin mẫu

| Mục             | Mô tả                                |
| --------------- | ------------------------------------ |
| **Title**       | Tên mẫu                              |
| **Prompt**      | Câu chỉ dẫn cho AI                   |
| **Model**       | Chọn mô hình AI sử dụng              |
| **Temperature** | Điều chỉnh mức độ sáng tạo (0.0~1.0) |

3. Thử nghiệm trong Playground

- Nhập phản hồi thử nghiệm bằng nút "Add Data"
- Nhấp "AI test execution" để kiểm tra kết quả

### Chỉnh sửa và xóa mẫu

- Nhấp vào thẻ mẫu → chỉnh sửa
- Xóa bằng nút **Delete Template**
- Việc xóa có thể ảnh hưởng đến các trường AI đang dùng mẫu đó

---

## Áp dụng trường AI cho kênh

Sau khi tạo mẫu trường AI, bạn phải áp dụng mẫu vào trường của kênh để xem kết quả phân tích AI trong phản hồi.

### 1. Thêm trường AI trong phần quản lý trường

Thêm trường AI trong **Settings > Channel List > [Chọn kênh] > Field Management**.

#### Các mục thiết lập trường AI

| Mục                     | Mô tả                         | Bắt buộc |
| ----------------------- | ----------------------------- | -------- |
| **Key**                 | Định danh duy nhất của trường | Bắt buộc |
| **Display Name**        | Tên hiển thị trên giao diện   | Bắt buộc |
| **Format**              | Chọn `aiField`                | Bắt buộc |
| **Template**            | Chọn mẫu trường AI đã tạo     | Bắt buộc |
| **Target Field**        | Trường văn bản cần phân tích  | Bắt buộc |
| **Property**            | Editable hoặc Read Only       | Bắt buộc |
| **AI Field Automation** | Tự động thực thi              | Tùy chọn |

#### Ví dụ thiết lập

```
Key: sentiment_analysis
Display Name: Phân tích cảm xúc
Format: aiField
Template: Phân tích cảm xúc phản hồi
Target Field: message
Property: Read Only
AI Field Automation: ON (tự động thực thi)
```

### 2. Kết nối mẫu và thiết lập trường đích

Chọn mẫu trường AI đã tạo trong danh sách thả xuống **Template**.

**Target Field** chỉ định các trường mà AI sẽ phân tích.

### 3. Thiết lập AI Field Automation

Chọn cách thực thi bằng công tắc **AI Field Automation**:

- **ON (Tự động)**: Tự động phân tích bằng AI khi có phản hồi mới
- **OFF (Thủ công)**: Người dùng phải tự nhấp nút thực thi

## Kiểm tra kết quả phân tích AI trong phản hồi

Sau khi thiết lập trường AI, bạn có thể xem kết quả phân tích AI trong danh sách và màn hình chi tiết phản hồi.

### Kiểm tra trong danh sách phản hồi

Các trường AI được thêm thành cột mới trong bảng phản hồi:

- **Tóm tắt**: Bản tóm tắt do AI tạo
- **Phân loại**: Kết quả phân loại của AI
- **Tiếng Hàn**: Kết quả dịch, v.v.

### Kiểm tra trong màn hình chi tiết phản hồi

Bạn có thể xem kết quả phân tích AI chi tiết hơn trong bảng chi tiết phản hồi:

1. Nhấp vào hàng phản hồi → bảng chi tiết bên phải mở ra
2. Kiểm tra kết quả phân tích AI theo từng trường
3. Kết quả phân tích hiển thị cho từng trường AI

## Chạy phân tích AI thủ công

Bạn có thể tự chạy phân tích AI trong màn hình chi tiết phản hồi.

### Sử dụng nút Run AI

1. Nhấp nút **Run AI** trong màn hình chi tiết phản hồi
2. AI thực hiện phân tích và tự động điền kết quả vào trường tương ứng
3. Có thể xem kết quả ngay sau khi phân tích xong

### Khi nào nên chạy thủ công

- **Tiết kiệm chi phí**: Chỉ phân tích AI những phản hồi cần thiết
- **Kiểm tra chất lượng**: Thử trước kết quả của mẫu mới
- **Phân tích lại**: Phân tích lại phản hồi hiện có sau khi sửa mẫu

---

## Cài đặt đề xuất issue bằng AI

![ai-issue-recommendation.png](/img/ai/ai-issue-recommendation.png)

Bạn có thể thiết lập tính năng tự động đề xuất issue dựa trên phản hồi trong tab **AI Issue Recommendation**.

### Tạo cài đặt đề xuất issue

![ai-issue-recommendation-create.png](/img/ai/ai-issue-recommendation-create.png)

1. Nhấp nút **Create New**
2. Nhập các mục thiết lập

| Mục              | Mô tả                                 | Bắt buộc |
| ---------------- | ------------------------------------- | -------- |
| **Channel**      | Chọn kênh cần áp dụng                 | Bắt buộc |
| **Target Field** | Trường cần phân tích (ví dụ: message) | Bắt buộc |
| **Prompt**       | Prompt nêu tiêu chí đề xuất           | Tùy chọn |
| **Enable**       | Công tắc bật tính năng                | Bắt buộc |

3. Cài đặt nâng cao

| Cài đặt                   | Mô tả                                                    |
| ------------------------- | -------------------------------------------------------- |
| **Model**                 | Mô hình sử dụng                                          |
| **Temperature**           | Điều chỉnh mức độ sáng tạo                               |
| **Data Reference Amount** | Lượng issue cần tham chiếu (issue và phản hồi liên quan) |

### Thử nghiệm tính năng đề xuất issue

Thử nghiệm trong Playground với cài đặt đã nhập:

1. Nhập phản hồi ví dụ
2. Nhấp "AI test execution"
3. Kiểm tra danh sách issue được đề xuất

### Sử dụng đề xuất trong phản hồi thực tế

Trong chế độ xem chi tiết phản hồi:

- Kiểm tra danh sách issue do AI đề xuất
- Chọn issue phù hợp bằng hộp kiểm
- Yêu cầu đề xuất khác bằng nút **Retry**

### Sử dụng đề xuất issue trong danh sách phản hồi

Với các kênh đã cấu hình đề xuất issue bằng AI, bạn cũng có thể dùng tính năng này trực tiếp trong danh sách phản hồi.

#### Cách sử dụng

1. Nhấp **nút +** ở **cột Issue** của phản hồi cần liên kết issue trong danh sách
2. Khi menu thả xuống xuất hiện, chọn **"Run AI"**
3. AI phân tích các issue liên quan và hiển thị danh sách đề xuất

#### Kiểm tra và áp dụng kết quả đề xuất

Sau khi AI phân tích xong, trong danh sách issue được đề xuất:

- Kiểm tra **các issue được đề xuất**
- Chọn issue phù hợp
- Có thể tạo issue mới
- Sau khi chọn, issue được tự động liên kết với phản hồi

#### Xử lý hàng loạt

Bạn có thể dùng đề xuất issue bằng AI khi chọn nhiều phản hồi, giúp phân loại phản hồi hiệu quả:

1. Chọn nhiều hàng trong danh sách phản hồi (bằng hộp kiểm)
2. Chạy đề xuất issue bằng AI từ menu thao tác hàng loạt phía trên
3. Kiểm tra và áp dụng issue được đề xuất cho từng phản hồi

---

## Tài liệu liên quan

- [Cài đặt trường](/vi/user-guide/feedback-management) - Cách áp dụng trường AI cho kênh
- [Tạo issue và quản lý trạng thái](/vi/user-guide/issue-management) - Cách sử dụng issue do AI đề xuất
- [Kiểm tra và lọc phản hồi](/vi/user-guide/feedback-management) - Cách xem kết quả phân tích AI
