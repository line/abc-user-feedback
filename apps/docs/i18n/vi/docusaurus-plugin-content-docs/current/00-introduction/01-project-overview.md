---
sidebar_position: 1
title: 'Tổng quan dự án'
description: 'Giới thiệu tổng quan về dự án.'
---

# Tổng quan dự án

## ABC User Feedback là gì?

ABC User Feedback là một ứng dụng web độc lập, được thiết kế để thu thập, phân loại và quản lý hiệu quả tiếng nói khách hàng (VoC). Giải pháp mã nguồn mở này tập trung vào việc quản lý phản hồi của người dùng một cách có hệ thống, từ đó rút ra những hiểu biết cần thiết để cải thiện sản phẩm và dịch vụ.

Hiện ứng dụng đang được sử dụng trong một dịch vụ có 10 triệu người dùng hoạt động hằng tháng (MAU), chứng minh độ ổn định khi xử lý phản hồi ở quy mô lớn.

## Giá trị cốt lõi

ABC User Feedback mang lại những giá trị cốt lõi sau:

1. **Quản lý phản hồi tập trung**: Quản lý phản hồi thu thập từ nhiều kênh tại một nơi
2. **Phân tích có cấu trúc**: Phân loại phản hồi và nhận diện xu hướng thông qua hệ thống issue
3. **Theo dõi issue**: Chuyển các vấn đề phát hiện trong phản hồi thành issue và theo dõi chúng
4. **Ra quyết định dựa trên dữ liệu**: Trực quan hóa dữ liệu phản hồi và rút ra hiểu biết qua dashboard

## Công nghệ sử dụng

ABC User Feedback được xây dựng trên các công nghệ web hiện đại:

- **Frontend**: [Next.js](https://nextjs.org/) - Framework frontend dựa trên React
- **Backend**: [NestJS](https://nestjs.com/) - Framework backend có khả năng mở rộng, dựa trên TypeScript
- **Cơ sở dữ liệu**: [MySQL v8](https://www.mysql.com/) - Cơ sở dữ liệu quan hệ đáng tin cậy
- **Công cụ tìm kiếm**: [OpenSearch v2.16](https://opensearch.org/) (tùy chọn) - Tìm kiếm hiệu năng cao cho lượng lớn dữ liệu phản hồi

## Tổng quan kiến trúc

ABC User Feedback gồm các thành phần chính sau:

1. **Giao diện web quản trị**: Ứng dụng web dựa trên Next.js, cung cấp giao diện quản lý phản hồi, theo dõi issue, dashboard, v.v.
2. **API server**: Máy chủ backend dựa trên NestJS, xử lý dữ liệu, logic nghiệp vụ, xác thực, v.v.
3. **Cơ sở dữ liệu**: MySQL lưu trữ phản hồi, issue, thông tin người dùng, v.v.
4. **Công cụ tìm kiếm**: OpenSearch (tùy chọn) cung cấp khả năng tìm kiếm hiệu năng cao cho lượng lớn dữ liệu phản hồi
5. **SMTP server**: Gửi các email cần cho quá trình xác thực người dùng, như xác minh email khi tạo tài khoản và đặt lại mật khẩu

Các thành phần này được đóng gói thành container bằng Docker nên dễ triển khai và mở rộng.

## Các trường hợp sử dụng chính

ABC User Feedback đặc biệt hữu ích trong các tình huống sau:

1. **Quy trình cải tiến sản phẩm**: Thu thập và phân tích phản hồi của người dùng để định hướng cải tiến sản phẩm
2. **Hỗ trợ khách hàng**: Theo dõi và quản lý hiệu quả các câu hỏi và vấn đề của người dùng
3. **Tối ưu trải nghiệm người dùng**: Cải thiện UX/UI dựa trên ý kiến người dùng
4. **Quản lý chất lượng**: Quản lý báo lỗi và yêu cầu tính năng một cách có hệ thống
5. **Ra quyết định dựa trên dữ liệu**: Hỗ trợ ra quyết định chiến lược bằng số liệu thống kê phản hồi

## Điểm khác biệt

ABC User Feedback khác với các công cụ quản lý phản hồi khác ở những điểm sau:

1. **Mã nguồn mở hoàn toàn**: Khác với các giải pháp thương mại, bạn có thể sử dụng miễn phí và tùy biến
2. **Tính năng cấp doanh nghiệp**: Cung cấp các tính năng cần cho môi trường doanh nghiệp như xác thực SSO và RBAC
3. **Khả năng mở rộng**: Hiệu năng đã được chứng minh với lượng người dùng lớn (10 triệu MAU)
4. **Dễ tích hợp**: Dễ dàng tích hợp với hệ thống hiện có qua RESTful API và webhook
5. **Container hóa**: Dễ triển khai và mở rộng nhờ hỗ trợ Docker

## Bước tiếp theo

Để bắt đầu với ABC User Feedback, hãy tham khảo các tài liệu sau:

- [Tính năng chính](./02-key-features.md) - Mô tả chi tiết các tính năng
- [Hướng dẫn cài đặt](/vi/developer-guide/installation/docker-hub-images) - Các phương pháp cài đặt

---

Tài liệu này giới thiệu tổng quan cơ bản về ABC User Feedback. Để biết thêm chi tiết, hãy tham khảo tài liệu ở các mục liên quan.
