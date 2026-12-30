---
sidebar_position: 2
title: 'Tích hợp API'
description: 'Tài liệu này hướng dẫn cách tích hợp hệ thống bên ngoài bằng API của ABC User Feedback, kèm ví dụ triển khai thực tế.'
---

# Tích hợp API

ABC User Feedback có thể tích hợp với hệ thống bên ngoài qua **RESTful API**. Bạn có thể thu thập phản hồi, quản lý issue và truy vấn dữ liệu bằng chương trình, nhờ đó dễ dàng tích hợp với dịch vụ hoặc quy trình làm việc hiện có.

---

## Thông tin cơ bản về API

### Tài liệu API chính thức

Bạn có thể xem **tài liệu API đầy đủ** của ABC User Feedback tại liên kết sau:

🔗 **[Tài liệu API chính thức (Redocly)](https://line.github.io/abc-user-feedback/)**

Tài liệu này cung cấp đặc tả chi tiết của mọi endpoint, ví dụ yêu cầu/kết quả trả về và giao diện để thử nghiệm thực tế.

### Base URL

```
https://your-domain.com/api
```

### Phương thức xác thực

Mọi yêu cầu API đều sử dụng **xác thực bằng API key**.

```http
X-API-KEY: your-api-key-here
Content-Type: application/json
```

:::warning Lưu ý bảo mật
Chỉ sử dụng API key ở phía máy chủ, không để lộ ở phía client (trình duyệt, ứng dụng di động).
:::

### Cách cấp API key

1. **Truy cập trang quản trị**: Đăng nhập vào trang quản trị ABC User Feedback
2. **Cài đặt dự án**: Chuyển đến trang cài đặt của dự án
3. **Quản lý API key**: Tạo API key mới trong menu "API Key Management"
4. **Sao chép key**: Lưu API key đã tạo ở nơi an toàn

:::info Quyền của API key
API key được cấp theo từng dự án và chỉ có thể truy cập dữ liệu của dự án đó.
:::

---

## Ví dụ các endpoint API chính

### 1. Tạo phản hồi

#### Tạo phản hồi cơ bản

```javascript
const createFeedback = async (
  projectId,
  channelId,
  message,
  issueNames = []
) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": "your-api-key-here",
      },
      body: JSON.stringify({
        message: message,
        issueNames: issueNames,
      }),
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const feedback = await createFeedback(1, 1, "Xảy ra lỗi thanh toán", [
  "Thanh toán",
  "Lỗi",
]);
```

### 2. Truy vấn phản hồi

#### Tìm kiếm phản hồi theo kênh

```javascript
const searchFeedbacks = async (
  projectId,
  channelId,
  searchText,
  limit = 10,
  page = 1
) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks/search`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": "your-api-key-here",
      },
      body: JSON.stringify({
        limit: limit,
        page: page,
        query: {
          searchText: searchText,
          createdAt: {
            gte: "2024-01-01",
            lt: "2024-12-31",
          },
        },
        sort: {
          createdAt: "DESC",
        },
      }),
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const feedbacks = await searchFeedbacks(1, 1, "Thanh toán", 20, 1);
console.log(
  `Đã lấy ${feedbacks.items.length} trên tổng số ${feedbacks.meta.totalItems} phản hồi`
);
```

#### Truy vấn một phản hồi

```javascript
const getFeedbackById = async (projectId, channelId, feedbackId) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks/${feedbackId}`,
    {
      method: "GET",
      headers: {
        "X-API-KEY": "your-api-key-here",
      },
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const feedback = await getFeedbackById(1, 1, 123);
console.log("Chi tiết phản hồi:", feedback);
```

#### Cập nhật phản hồi

```javascript
const updateFeedback = async (projectId, channelId, feedbackId, updateData) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks/${feedbackId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": "your-api-key-here",
      },
      body: JSON.stringify(updateData),
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const updatedFeedback = await updateFeedback(1, 1, 123, {
  message: "Nội dung phản hồi đã cập nhật",
  issueNames: ["Issue đã cập nhật"],
});
```

#### Xóa phản hồi

```javascript
const deleteFeedbacks = async (projectId, channelId, feedbackIds) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": "your-api-key-here",
      },
      body: JSON.stringify({
        feedbackIds: feedbackIds,
      }),
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const result = await deleteFeedbacks(1, 1, [123, 124, 125]);
console.log("Đã xóa xong:", result);
```

### 3. Quản lý issue

#### Tạo issue

```javascript
const createIssue = async (projectId, name, description) => {
  const response = await fetch(`/api/projects/${projectId}/issues`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": "your-api-key-here",
    },
    body: JSON.stringify({
      name: name,
      description: description,
    }),
  });

  return await response.json();
};

// Ví dụ sử dụng
const issue = await createIssue(
  1,
  "Lỗi thanh toán",
  "Người dùng gặp lỗi trong quá trình thanh toán"
);
```

#### Tìm kiếm issue

```javascript
const searchIssues = async (projectId, query = {}) => {
  const response = await fetch(`/api/projects/${projectId}/issues/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": "your-api-key-here",
    },
    body: JSON.stringify({
      limit: 10,
      page: 1,
      query: query,
      sort: {
        createdAt: "DESC",
      },
    }),
  });

  return await response.json();
};

// Ví dụ sử dụng
const issues = await searchIssues(1, { name: "Thanh toán" });
```

#### Truy vấn issue

```javascript
const getIssueById = async (projectId, issueId) => {
  const response = await fetch(`/api/projects/${projectId}/issues/${issueId}`, {
    method: "GET",
    headers: {
      "X-API-KEY": "your-api-key-here",
    },
  });

  return await response.json();
};

// Ví dụ sử dụng
const issue = await getIssueById(1, 123);
console.log("Chi tiết issue:", issue);
```

#### Cập nhật issue

```javascript
const updateIssue = async (projectId, issueId, updateData) => {
  const response = await fetch(`/api/projects/${projectId}/issues/${issueId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": "your-api-key-here",
    },
    body: JSON.stringify(updateData),
  });

  return await response.json();
};

// Ví dụ sử dụng
const updatedIssue = await updateIssue(1, 123, {
  name: "Tên issue đã cập nhật",
  description: "Mô tả issue đã cập nhật",
});
```

#### Xóa issue

```javascript
const deleteIssues = async (projectId, issueIds) => {
  const response = await fetch(`/api/projects/${projectId}/issues`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": "your-api-key-here",
    },
    body: JSON.stringify({
      issueIds: issueIds,
    }),
  });

  return await response.json();
};

// Ví dụ sử dụng
const result = await deleteIssues(1, [123, 124, 125]);
console.log("Đã xóa issue xong:", result);
```

#### Thêm issue vào phản hồi

```javascript
const addIssueToFeedback = async (
  projectId,
  channelId,
  feedbackId,
  issueId
) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks/${feedbackId}/issues/${issueId}`,
    {
      method: "POST",
      headers: {
        "X-API-KEY": "your-api-key-here",
      },
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const result = await addIssueToFeedback(1, 1, 123, 456);
console.log("Đã thêm issue:", result);
```

#### Gỡ issue khỏi phản hồi

```javascript
const removeIssueFromFeedback = async (
  projectId,
  channelId,
  feedbackId,
  issueId
) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/feedbacks/${feedbackId}/issues/${issueId}`,
    {
      method: "DELETE",
      headers: {
        "X-API-KEY": "your-api-key-here",
      },
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const result = await removeIssueFromFeedback(1, 1, 123, 456);
console.log("Đã gỡ issue:", result);
```

### 4. Thông tin dự án và kênh

#### Truy vấn thông tin dự án

```javascript
const getProjectInfo = async (projectId) => {
  const response = await fetch(`/api/projects/${projectId}`, {
    method: "GET",
    headers: {
      "X-API-KEY": "your-api-key-here",
    },
  });

  return await response.json();
};

// Ví dụ sử dụng
const project = await getProjectInfo(1);
console.log("Thông tin dự án:", project);
```

#### Truy vấn trường của kênh

```javascript
const getChannelFields = async (projectId, channelId) => {
  const response = await fetch(
    `/api/projects/${projectId}/channels/${channelId}/fields`,
    {
      method: "GET",
      headers: {
        "X-API-KEY": "your-api-key-here",
      },
    }
  );

  return await response.json();
};

// Ví dụ sử dụng
const fields = await getChannelFields(1, 1);
console.log("Các trường của kênh:", fields);
```

---

## Thử nghiệm API bằng Swagger

ABC User Feedback cung cấp **Swagger UI** để bạn dễ dàng thử nghiệm và tìm hiểu API.

### Cách truy cập Swagger

Truy cập bằng **địa chỉ API server + `/docs`**:

```
https://your-domain.com/api/docs
```

Hoặc ở **định dạng ReDoc**:

```
https://your-domain.com/api/docs/redoc
```

### Thiết lập API key trong Swagger

1. Nhấp nút **"Authorize"** ở phía trên Swagger UI
2. Nhập API key đã cấp vào trường **X-API-KEY**
3. Nhấp **"Authorize"** để hoàn tất xác thực

Sau đó, mọi yêu cầu API sẽ tự động kèm API key để thử nghiệm.

### Mẹo sử dụng Swagger

- Dùng nút **"Try it out"** để thử gọi API thực tế
- Kiểm tra cấu trúc dữ liệu trả về thực tế ở mục **Response body**
- Xem định dạng chi tiết của dữ liệu yêu cầu/trả về ở tab **Schema**
- Tự động tạo lệnh **cURL** để thử nghiệm trên CLI

---

## Xử lý lỗi và thử lại

### Mã trạng thái HTTP

| Mã trạng thái | Ý nghĩa               | Cách xử lý                       |
| ------------- | --------------------- | -------------------------------- |
| **200**       | Thành công            | Xử lý bình thường                |
| **400**       | Yêu cầu không hợp lệ  | Kiểm tra dữ liệu yêu cầu         |
| **401**       | Xác thực thất bại     | Kiểm tra API key                 |
| **403**       | Không có quyền        | Kiểm tra quyền truy cập dự án    |
| **404**       | Không tìm thấy        | Kiểm tra giá trị ID              |
| **429**       | Vượt giới hạn yêu cầu | Thử lại sau ít phút              |
| **500**       | Lỗi máy chủ           | Thử lại hoặc liên hệ nhóm hỗ trợ |

## Cách phân tích dữ liệu trả về

### Cấu trúc dữ liệu trả về có phân trang

```json
{
  "meta": {
    "itemCount": 10,
    "totalItems": 100,
    "itemsPerPage": 10,
    "totalPages": 10,
    "currentPage": 1
  },
  "items": [
    {
      "id": 1,
      "message": "Nội dung phản hồi",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "issues": [
        {
          "id": 1,
          "name": "Tên issue"
        }
      ]
    }
  ]
}
```

## Bảo mật và tối ưu hiệu năng

### Bảo mật API key

- **Sử dụng biến môi trường**: Quản lý API key bằng biến môi trường
- **Chỉ dùng ở phía máy chủ**: Không để lộ API key ở phía client
- **Thay key định kỳ**: Thường xuyên thay API key
- **Danh sách IP được phép**: Chỉ cho phép truy cập từ IP cụ thể khi có thể

### Tối ưu hiệu năng

- **Sử dụng phân trang**: Đặt limit phù hợp khi truy vấn lượng lớn dữ liệu
- **Chỉ yêu cầu trường cần thiết**: Rút ngắn thời gian trả kết quả bằng cách tối ưu truy vấn
- **Chiến lược cache**: Cache dữ liệu thường xuyên truy vấn ở phía client
- **Xử lý theo lô**: Gộp nhiều yêu cầu để xử lý cùng lúc

## Tài liệu liên quan

- [Quản lý API key](/vi/user-guide/settings/api-key-management) - Cách cấp API key trên giao diện
- [Cài đặt hình ảnh](/vi/user-guide/settings/image-setting) - Cài đặt để sử dụng API tải hình ảnh lên
- [Tích hợp webhook](/vi/user-guide/settings/webhook-management) - Cài đặt thông báo theo thời gian thực dùng cùng API
