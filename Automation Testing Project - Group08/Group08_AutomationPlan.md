# Group08 · Kế hoạch kiểm thử tự động Assignment 10

Nhóm kiểm thử Di Động Việt trên Chromium desktop bằng Playwright Test và TypeScript. Phạm vi gồm F01–F15. Các file ASM09 kiểm chứng thêm các tình huống nâng cao và cung cấp minh chứng riêng cho các ứng viên defect.

## Chọn ca và dữ liệu

Tự động hóa các luồng chính có đầu vào và kết quả kiểm tra được, cùng các biến thể âm, biên, kiểm tra dữ liệu, trạng thái hoặc ngoại lệ phù hợp từng chức năng. Mỗi chức năng ghi dữ liệu và precondition trong tab test case của Sheet chung. Chọn fixture đang còn trên website, kiểm tra giá hoặc tồn kho trước khi so sánh, và tách browser context theo thiết kế của từng spec.

| Phạm vi | Kiểm tra tự động và dữ liệu chính |
| --- | --- |
| F01–F03 · Đức | Từ khóa sản phẩm, tiêu chí lọc và danh sách so sánh với sản phẩm đang hiển thị. |
| F04–F06 · Giang | Màu, phiên bản và dung lượng, thao tác giỏ nháp và chuyển sang checkout. |
| F07–F09 · Tân | Dữ liệu giao hàng tổng hợp, tìm và chọn cửa hàng, tra cứu với mã thử nghiệm phù hợp. |
| F10–F12 · Hàn | Thiết bị và phân loại thu cũ, địa điểm/từ khóa cửa hàng, dữ liệu tổng hợp của biểu mẫu doanh nghiệp. |
| F13–F15 · Thư | Sản phẩm hỗ trợ trả góp, giỏ dưới và trên hạn mức, giá theo biến thể và số lượng. [Kế hoạch chi tiết](../docs/ASM10_23130318_F13_F15.md). |

Dùng dữ liệu tổng hợp và fixture đã được phép sử dụng. Các luồng cần đơn thật, thanh toán thật, OTP hoặc gửi liên hệ thực tế yêu cầu môi trường thử nghiệm phù hợp. Ghi Skipped cùng lý do khi điều kiện chạy cần thiết không có.

## Tổ chức, thực thi và minh chứng

1. Mỗi thành viên lưu spec và helper trong `tests/MaSV_HoTen_TestScripts/` và liên kết ID testcase với tab tương ứng trong Sheet chung.
2. Cài dependency từ `package-lock.json` rồi cài Chromium. Xem [README](../README.md#4-cài-đặt-môi-trường).
3. Dùng `npm run test:asm10 -- all --list` để kiểm tra phạm vi. Ngày 03/12/2026 đã thu thập 460 ca chức năng và 170 kịch bản ASM09 trong 20 spec.
4. Dùng `npm run test:asm10 -- all` trên website thực tế để tạo report tích hợp. Chọn MSSV khi cần chạy riêng. `--grep` lọc một testcase theo ID. Full suite dùng một worker và không retry.
5. Giữ HTML, JSON, JUnit, log và metadata theo cùng mã lượt. Đối chiếu UI, ảnh và trace trước khi kết luận lỗi script, dữ liệu, môi trường hay ứng viên defect website. Thực thi lại các ca cần kiểm chứng với điều kiện được ghi rõ.
6. Cập nhật Actual Result, Status và Evidence trên Sheet chung, cùng bước tái hiện và hồ sơ minh chứng của các defect đã xác nhận. Giữ kết quả lịch sử theo đúng phạm vi và ngày chạy của từng bộ.

Xem [hướng dẫn chạy và kiểm tra báo cáo](../docs/ASM10_FULL_SUITE_GUIDE.md) và [phân loại defect nhóm](../docs/ASM10_DEFECT_ANALYSIS.md).
