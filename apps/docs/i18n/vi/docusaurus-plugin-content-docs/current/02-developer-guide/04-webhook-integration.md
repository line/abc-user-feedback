---
sidebar_position: 4
title: 'Tích hợp webhook'
description: 'Tài liệu này hướng dẫn cách tích hợp với hệ thống bên ngoài theo thời gian thực bằng webhook, kèm ví dụ triển khai.'
---

# Tích hợp webhook

Với webhook, bạn có thể chuyển các sự kiện chính trong ABC User Feedback đến hệ thống bên ngoài theo thời gian thực. Bạn có thể tích hợp với thông báo Slack, quy trình tự động, hệ thống phân tích riêng, v.v.

---

## Các loại sự kiện được hỗ trợ

ABC User Feedback hỗ trợ các sự kiện sau:

### 1. FEEDBACK_CREATION

Xảy ra khi có phản hồi mới được tạo.

**Header của yêu cầu:**

```
Content-Type: application/json
x-webhook-token: your-secret-token
```

**Ví dụ payload:**

```json
{
  "event": "FEEDBACK_CREATION",
  "data": {
    "feedback": {
      "id": 123,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "message": "Nội dung phản hồi của người dùng",
      "userEmail": "user@example.com",
      "issues": [
        {
          "id": 456,
          "createdAt": "2024-01-15T10:30:00.000Z",
          "updatedAt": "2024-01-15T10:30:00.000Z",
          "name": "Báo lỗi",
          "description": "Mô tả issue",
          "status": "OPEN",
          "externalIssueId": "EXT-123",
          "feedbackCount": 5
        }
      ]
    },
    "channel": {
      "id": 1,
      "name": "Phản hồi website"
    },
    "project": {
      "id": 1,
      "name": "Dự án của tôi"
    }
  }
}
```

### 2. ISSUE_CREATION

Xảy ra khi có issue mới được tạo.

**Ví dụ payload:**

```json
{
  "event": "ISSUE_CREATION",
  "data": {
    "issue": {
      "id": 789,
      "createdAt": "2024-01-15T11:00:00.000Z",
      "updatedAt": "2024-01-15T11:00:00.000Z",
      "name": "Issue mới",
      "description": "Mô tả issue",
      "status": "OPEN",
      "externalIssueId": "EXT-789",
      "feedbackCount": 0
    },
    "project": {
      "id": 1,
      "name": "Dự án của tôi"
    }
  }
}
```

### 3. ISSUE_STATUS_CHANGE

Xảy ra khi trạng thái issue thay đổi.

**Ví dụ payload:**

```json
{
  "event": "ISSUE_STATUS_CHANGE",
  "data": {
    "issue": {
      "id": 789,
      "createdAt": "2024-01-15T11:00:00.000Z",
      "updatedAt": "2024-01-15T12:00:00.000Z",
      "name": "Tên issue",
      "description": "Mô tả issue",
      "status": "IN_PROGRESS",
      "externalIssueId": "EXT-789",
      "feedbackCount": 3
    },
    "project": {
      "id": 1,
      "name": "Dự án của tôi"
    },
    "previousStatus": "OPEN"
  }
}
```

### 4. ISSUE_ADDITION

Xảy ra khi issue được thêm vào phản hồi.

**Ví dụ payload:**

```json
{
  "event": "ISSUE_ADDITION",
  "data": {
    "feedback": {
      "id": 123,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "message": "Nội dung phản hồi của người dùng",
      "issues": [
        {
          "id": 456,
          "name": "Issue hiện có",
          "status": "OPEN"
        },
        {
          "id": 789,
          "name": "Issue mới thêm",
          "status": "OPEN"
        }
      ]
    },
    "channel": {
      "id": 1,
      "name": "Phản hồi website"
    },
    "project": {
      "id": 1,
      "name": "Dự án của tôi"
    },
    "addedIssue": {
      "id": 789,
      "createdAt": "2024-01-15T11:00:00.000Z",
      "updatedAt": "2024-01-15T11:00:00.000Z",
      "name": "Issue mới thêm",
      "description": "Mô tả issue",
      "status": "OPEN",
      "externalIssueId": "EXT-456",
      "feedbackCount": 1
    }
  }
}
```

---

## Triển khai máy chủ nhận webhook

Bạn cần triển khai một máy chủ HTTP để nhận webhook. Máy chủ phải đáp ứng các yêu cầu sau:

### Yêu cầu cơ bản

1. **Xử lý yêu cầu HTTP POST**: Webhook được gửi bằng HTTP POST
2. **Phân tích payload JSON**: Nội dung yêu cầu ở định dạng JSON
3. **Trả về mã 200**: Phải trả về mã trạng thái 200 khi xử lý thành công

### Ví dụ triển khai (Node.js/Express)

```javascript
const express = require('express');
const app = express();

app.use(express.json());

app.post('/webhook', (req, res) => {
  const { event, data } = req.body;
  const token = req.headers['x-webhook-token'];

  // Xác minh token
  if (token !== 'your-secret-token') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Xử lý sự kiện
  switch (event) {
    case 'FEEDBACK_CREATION':
      console.log('Phản hồi mới được tạo:', data.feedback);
      // Logic xử lý phản hồi
      break;
    case 'ISSUE_CREATION':
      console.log('Issue mới được tạo:', data.issue);
      // Logic xử lý issue
      break;
    case 'ISSUE_STATUS_CHANGE':
      console.log(
        'Trạng thái issue đã thay đổi:',
        data.issue,
        'Trạng thái trước đó:',
        data.previousStatus,
      );
      // Logic xử lý thay đổi trạng thái
      break;
    case 'ISSUE_ADDITION':
      console.log('Issue được thêm:', data.addedIssue);
      // Logic xử lý khi thêm issue
      break;
  }

  res.status(200).json({ success: true });
});

app.listen(3000, () => {
  console.log('Máy chủ nhận webhook đang chạy trên cổng 3000.');
});
```

---

## Chính sách bảo mật và thử lại

### Lưu ý về bảo mật

- **Xác minh token**: Xác minh yêu cầu qua header `x-webhook-token`
- **Sử dụng HTTPS**: Luôn sử dụng HTTPS trong môi trường production

### Chính sách thử lại

- **Tự động thử lại**: ABC User Feedback tự động thử lại tối đa 3 lần khi gửi webhook thất bại
- **Khoảng cách giữa các lần thử**: Mỗi lần thử lại được thực hiện sau 3 giây

### Xử lý lỗi

- **Lỗi 4xx**: Được xem là lỗi của client, không thử lại
- **Lỗi 5xx**: Được xem là lỗi của máy chủ, có thử lại
- **Lỗi mạng**: Thử lại khi kết nối thất bại

---

## Ví dụ sử dụng

### 1. Dịch tự động

```javascript
// Nhận sự kiện FEEDBACK_CREATION và tự động dịch
if (event === 'FEEDBACK_CREATION') {
  const translatedMessage = await translateText(data.feedback.message);
  // Cập nhật phản hồi với nội dung đã dịch
  await updateFeedback(data.feedback.id, { translatedMessage });
}
```

### 2. Tích hợp hệ thống ticket bên ngoài

```javascript
// Nhận sự kiện ISSUE_CREATION và tạo ticket trên hệ thống bên ngoài
if (event === 'ISSUE_CREATION') {
  const ticketId = await createExternalTicket({
    title: data.issue.name,
    description: data.issue.description,
    priority: 'medium',
  });
  // Lưu ID ticket bên ngoài vào issue
  await updateIssue(data.issue.id, { externalIssueId: ticketId });
}
```

### 3. Tích hợp hệ thống thông báo

```javascript
// Nhận sự kiện ISSUE_STATUS_CHANGE và thông báo cho nhóm
if (event === 'ISSUE_STATUS_CHANGE') {
  await sendSlackNotification({
    channel: '#feedback-alerts',
    message: `Trạng thái của issue "${data.issue.name}" đã đổi từ ${data.previousStatus} sang ${data.issue.status}.`,
  });
}
```

---

## Tài liệu liên quan

- [Quản lý webhook](/vi/user-guide/settings/webhook-management) - Cách cấu hình webhook trên giao diện
- [Tích hợp API](./02-api-integration.md) - Cách sử dụng API cùng webhook
- [Quản lý issue](/vi/user-guide/issue-management) - Hiểu sự kiện thay đổi trạng thái issue
