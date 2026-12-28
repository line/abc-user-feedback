---
sidebar_position: 3
title: 'Tính năng chính'
description: 'Giới thiệu các tính năng chính.'
---

# Tính năng chính

ABC User Feedback cung cấp nhiều tính năng để thu thập, quản lý và phân tích hiệu quả phản hồi của người dùng. Tài liệu này mô tả chi tiết các tính năng cốt lõi.

## Hệ thống gắn thẻ phản hồi

![Feedback Tag](/assets/01-feedback-tag.png)

Hệ thống gắn thẻ phản hồi là tính năng cốt lõi giúp phân loại và quản lý lượng lớn phản hồi của người dùng một cách có hệ thống.

### Tính năng chính

- **Gán nhiều issue**: Gán nhiều issue cho mỗi phản hồi để phân loại đa chiều
- **Tạo issue tùy chỉnh**: Tạo và quản lý các issue phù hợp với đặc thù của dự án
- **Lọc theo issue**: Lọc phản hồi theo issue để tập trung vào chủ đề cụ thể
- **Thống kê issue**: Rút ra hiểu biết từ tần suất và xu hướng sử dụng issue

### Cách sử dụng

1. Tạo danh mục issue và issue trong trang quản trị
2. Gán issue liên quan cho phản hồi nhận được
3. Lọc và phân tích phản hồi theo issue
4. Nhận diện các vấn đề và xu hướng chính qua cách sử dụng issue

## Chế độ kanban

![Issue Kanban](/assets/02-Issue-Kanban.png)

Chế độ kanban giúp quản lý trực quan các nhóm issue và tối ưu quy trình làm việc.

### Tính năng chính

- **Kéo thả trực quan**: Giao diện đơn giản để thay đổi trạng thái issue
- **Cột theo trạng thái**: Chia cột theo tiến độ của issue (ví dụ: Cần làm, Đang làm, Hoàn thành)
- **Trực quan hóa quy trình**: Nắm bắt quy trình và tiến độ của nhóm chỉ trong nháy mắt
- **Quản lý khối lượng công việc**: Theo dõi khối lượng công việc qua số issue ở mỗi trạng thái
- **Lọc và sắp xếp**: Lọc và sắp xếp issue trên bảng kanban theo nhiều tiêu chí

### Cách sử dụng

1. Chọn chế độ xem kanban
2. Kiểm tra và quản lý issue theo trạng thái
3. Thay đổi trạng thái issue bằng thao tác kéo thả
4. Tối ưu quy trình làm việc của nhóm và phát hiện điểm nghẽn

## Tích hợp issue tracker

![Issue Tracker](/assets/03-issue-tracker.png)

Tích hợp issue tracker giúp quản lý có hệ thống các vấn đề hoặc điểm cần cải thiện phát hiện trong phản hồi.

### Tính năng chính

- **Hiển thị trạng thái**: Hiển thị trực quan trạng thái hiện tại của issue (New, In Progress, Resolved, v.v.)
- **Tích hợp hệ thống bên ngoài**: Kết nối với hệ thống issue tracker (JIRA)

### Cách sử dụng

1. Tạo issue từ phản hồi hoặc trong menu issue
2. Cấu hình kết nối với issue tracker bên ngoài (tùy chọn)
3. Thiết lập chi tiết issue và ticket theo dõi
4. Theo dõi và cập nhật tiến độ issue
5. Đóng issue sau khi giải quyết xong

## Đăng nhập một lần (SSO)

![Single Sign-on](/assets/04-single-signon.png)

Đăng nhập một lần giúp đơn giản hóa quá trình xác thực và tăng cường bảo mật trong môi trường doanh nghiệp.

### Tính năng chính

- **Hỗ trợ OAuth**: Xác thực qua nhiều nhà cung cấp OAuth
- **Tích hợp ID doanh nghiệp**: Tích hợp liền mạch với hệ thống ID doanh nghiệp hiện có
- **Quản lý người dùng tập trung**: Quản lý quyền truy cập của người dùng qua một hệ thống xác thực duy nhất
- **Tăng cường bảo mật**: Áp dụng xác thực đa yếu tố và chính sách bảo mật của doanh nghiệp
- **Đăng nhập đơn giản**: Người dùng không cần tạo thêm tài khoản

### Nhà cung cấp SSO được hỗ trợ

- Google
- Tùy chỉnh (nhà cung cấp OAuth 2.0 và OpenID Connect tiêu chuẩn)

### Cách sử dụng

1. Cấu hình nhà cung cấp SSO trong phần cài đặt quản trị
2. Thiết lập tham số xác thực và URL chuyển hướng
3. Cấu hình ánh xạ thuộc tính người dùng
4. Bật và kiểm tra đăng nhập SSO

## Kiểm soát truy cập theo vai trò (RBAC)

![Role Management](/assets/05-role-management.png)

Kiểm soát truy cập theo vai trò giúp quản lý hiệu quả quyền của người dùng và duy trì bảo mật hệ thống.

### Tính năng chính

- **Vai trò định sẵn**: Cung cấp các vai trò cơ bản như quản trị viên, người phân tích, người xem
- **Tạo vai trò tùy chỉnh**: Tạo vai trò và quyền phù hợp với cơ cấu tổ chức
- **Kiểm soát quyền chi tiết**: Thiết lập quyền truy cập theo chức năng và dữ liệu
- **Quản lý gán vai trò**: Gán và thay đổi vai trò cho từng người dùng
- **Kế thừa quyền**: Hỗ trợ cấu trúc quyền phân cấp

### Cách sử dụng

1. Mở menu quản lý vai trò trong trang quản trị
2. Tạo vai trò mới hoặc chỉnh sửa vai trò hiện có khi cần
3. Gán vai trò phù hợp cho người dùng
4. Định kỳ rà soát quyền và phạm vi truy cập của từng vai trò

## Dashboard

![Dashboard](/assets/06-dashboard.png)

Dashboard trực quan hóa dữ liệu phản hồi để bạn nắm bắt nhanh những thông tin quan trọng.

### Tính năng chính

- **Thống kê theo thời gian thực**: Hiển thị các chỉ số chính như số phản hồi, số issue, tỷ lệ giải quyết
- **Phân tích xu hướng**: Biểu đồ thể hiện xu hướng phản hồi và issue theo thời gian
- **Phân bố issue**: Trực quan hóa phân bố phản hồi theo issue

### Biểu đồ và widget

1. **Thẻ tóm tắt phản hồi**: Các chỉ số chính như tổng số phản hồi, phản hồi mới, phản hồi đã xử lý
2. **Biểu đồ chuỗi thời gian**: Xu hướng phản hồi theo ngày/tuần/tháng
3. **Biểu đồ tròn trạng thái issue**: Phân bố theo trạng thái issue

### Cách sử dụng

1. Mở trang dashboard
2. Điều chỉnh phạm vi dữ liệu bằng khoảng thời gian và bộ lọc
3. Phân tích các chỉ số và xu hướng chính
4. Đưa ra quyết định và việc cần làm dựa trên hiểu biết thu được

## Tính năng bổ sung

Ngoài các tính năng chính ở trên, ABC User Feedback còn cung cấp:

### Tích hợp API

- Tích hợp với hệ thống bên ngoài qua RESTful API
- Thu thập và quản lý phản hồi bằng chương trình

### Webhook

- Thông báo cho hệ thống bên ngoài khi có sự kiện quan trọng
- Hỗ trợ xây dựng quy trình làm việc tự động

### Tích hợp lưu trữ hình ảnh

- Quản lý hình ảnh do người dùng gửi qua bộ lưu trữ tương thích S3
- Đính kèm ảnh chụp màn hình và hình ảnh vào phản hồi

### Xuất dữ liệu

- Xuất dữ liệu phản hồi ở định dạng CSV, Excel

### Hỗ trợ đa ngôn ngữ

- Cung cấp giao diện bằng nhiều ngôn ngữ
- Quản lý phản hồi đa ngôn ngữ cho các nhóm quốc tế

---

Tài liệu này giới thiệu tổng quan các tính năng chính của ABC User Feedback. Để biết cách sử dụng chi tiết từng tính năng, hãy tham khảo [Hướng dẫn sử dụng](/vi/user-guide/getting-started).
