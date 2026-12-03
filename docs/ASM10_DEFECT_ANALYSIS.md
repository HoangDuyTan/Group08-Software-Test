# Assignment 10 · Phân tích defect nhóm 08

Đối chiếu ngày **03/12/2026** với [Google Sheets Defect List](https://docs.google.com/spreadsheets/d/17VeFD6110NPpneF5JzfU9Wwv2ukMvzr5ERXA5gat26E/edit?usp=drive_link) và [hồ sơ minh chứng của nhóm](../Test%20Report%20-%20Group08/REPORT_INDEX.md). Nhóm có **50 dòng báo cáo**, 10 dòng mỗi người. Tổng số defect độc lập đủ bằng chứng vẫn cần xác nhận theo trạng thái, hiện tượng và đối chứng của từng dòng.

| Thành viên | Phạm vi | Dòng trên Sheet | High / Medium / Low trên Sheet | Trạng thái tại thời điểm đọc |
| --- | --- | ---: | --- | --- |
| Phạm Minh Đức | F01–F03 | 10 | 0 / 6 / 4 | 5 Inconclusive, 4 Not Reproduced, 1 Candidate chờ xác minh. |
| Nguyễn Trường Giang | F04–F06 | 10 | 4 / 6 / 0 | 10 Open – Reproduced theo Sheet. |
| Hoàng Duy Tân | F07–F09 | 10 | 2 / 7 / 1 | 8 Open, 1 cần rà lại kỳ vọng UX và 1 tái hiện gián đoạn. |
| Nguyễn Văn Anh Hàn | F10–F12 | 10 | 3 / 5 / 2 | 10 Open theo Sheet. |
| Trần Thị Minh Thư | F13–F15 | 10 | 4 / 6 / 0 | Sheet đang là bản cũ. Bản 03/12 có 3 High, 7 Medium. |
| **Tổng theo Sheet** | **F01–F15** | **50** | **13 / 30 / 7** | Thống kê dòng, gồm cả lỗi chưa đủ điều kiện xác nhận. |

Khi thay đúng 10 dòng của Thư bằng bộ 03/12, tổng mức độ theo các dòng sẽ là **12 High, 31 Medium, 7 Low**. Ba mã THU-07, THU-08, THU-10 giữ nguyên nhưng nội dung thay đổi. Mục lục và ảnh trong repo phải được đối chiếu theo bộ ngày 03/12 khi bảo vệ.

## Phân bố 50 dòng theo chức năng và nhóm lỗi

Bảng lấy 40 dòng của các thành viên từ Sheet và 10 dòng của Thư từ bộ 03/12. Mỗi dòng có một nhóm chính theo hiện tượng được mô tả. Các số liệu bao gồm báo cáo đang chờ xác minh.

| Thành viên | Số dòng theo chức năng | Chức năng | Đầu vào | Biên | Nghiệp vụ | Trạng thái | Tích hợp | Ngoại lệ |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Đức | F01: 4 · F02: 3 · F03: 3 | 1 | 2 | 0 | 4 | 3 | 0 | 0 |
| Giang | F04: 1 · F05: 5 · F06: 4 | 1 | 0 | 1 | 1 | 3 | 3 | 1 |
| Tân | F07: 1 · F08: 3 · F09: 6 | 0 | 6 | 0 | 0 | 2 | 0 | 2 |
| Hàn | F10: 3 · F11: 2 · F12: 5 | 1 | 5 | 1 | 1 | 1 | 1 | 0 |
| Thư | F13: 5 · F14: 3 · F15: 2 | 0 | 0 | 0 | 2 | 3 | 3 | 2 |
| **Tổng** | **50** | **3** | **13** | **2** | **8** | **12** | **7** | **5** |

Các thành viên cần đối chiếu lại nhóm lỗi với bằng chứng của mình trước khi chốt. Mã phản hồi HTTP hoặc thông báo kỹ thuật chưa đủ để kết luận lỗi xác thực hay phân quyền.

## Trường hợp tiêu biểu theo thành viên

Bảng ghi hiện tượng tại lượt quan sát và đề xuất cách kiểm tra giả thuyết. Trường hợp của Đức đang ở mức ứng viên.

| Thành viên và mã | Hiện tượng và ảnh hưởng | Giả thuyết cần kiểm tra | Hướng xử lý và kiểm tra lại |
| --- | --- | --- | --- |
| Đức · DDV-DUC-10 · F03 | Playwright quan sát sản phẩm so sánh đã chọn biến mất sau cập nhật ở tab khác. Kiểm tra thủ công trước đó có kết quả khác. | Hai tab có thể ghi đè danh sách từ dữ liệu cục bộ khác thời điểm. | Đối chiếu thứ tự cập nhật giữa hai tab, đồng bộ danh sách đã lưu trước khi ghi và kiểm tra lại sau reload. |
| Giang · DDV-GIANG-07 · F06 | Sau khi gộp hai dòng cùng SKU, checkout giữ một gói dịch vụ và thấp hơn tổng giỏ 1.112.000 ₫ trong lần kiểm chứng. | Khi gộp SKU, dữ liệu có thể được nhóm theo sản phẩm mà thiếu khóa nhận diện gói dịch vụ. | Giữ liên kết từng gói với dòng đã chọn. Đối chiếu số gói và tổng tiền ở giỏ và checkout cho cùng dữ liệu. |
| Tân · DDV-TAN-06 · F08 | Điểm nhận Trần Não đã xác nhận không còn hiển thị sau khi tải lại checkout. Khách có thể phải chọn lại. | Trạng thái điểm nhận có thể thiếu bước lưu hoặc khôi phục khi tải trang. | Khôi phục điểm đã xác nhận nếu còn hợp lệ. Nếu điểm hết khả dụng, hiển thị lý do và yêu cầu chọn lại. |
| Hàn · DDV-HAN-02 · F10 | Báo giá máy loại 4–6 cộng 3.500.000 ₫ dù điều kiện trên popup ghi loại 1–3. Số tiền thu dự kiến có thể gây hiểu nhầm. | Phần tính trợ giá và phần hiện điều kiện có thể dùng quy tắc khác nhau. | Dùng cùng quy tắc cho giá và thông báo. Đối chiếu loại 1–3 với loại 4–6 trên cùng model. |
| Thư · DDV-THU-01 · F13 | Dòng Gốc + Lãi hiển thị 3.992.000 ₫ trong khi giá trị đối chiếu là 4.373.136 ₫ ở cùng gói Home Credit. | Dòng báo giá có thể lấy trường tiền gốc. | Hiển thị đúng giá trị gốc cộng lãi. Kiểm tra gói có lãi và gói 0% với cùng cấu hình trả trước và kỳ hạn. |

Xem [mục lục minh chứng của cả năm thành viên](../Test%20Report%20-%20Group08/REPORT_INDEX.md) và [bảng đối chiếu các mã F13–F15](ASM10_23130318_F13_F15.md).

## Rủi ro và việc cần đối chiếu

- **Lượt tích hợp 03/12:** Kịch bản DDV-DUC-10 ghi nhận mất sản phẩm đã chọn sau khi cập nhật danh sách so sánh ở tab khác. Playwright lưu một lần quan sát dưới trạng thái `DEFECT_CANDIDATE`. Cần lặp lại và đối chứng trước khi cập nhật trạng thái trên Sheet chung. Năm kịch bản ASM09 của Đức bị Skip do điều kiện chạy và bốn kịch bản không tái hiện lỗi trong lượt này.
- **Chồng lấn hiện tượng:** DDV-THU-08 xuất hiện khi chỉ trì hoãn phản hồi cập nhật giỏ đã thành công trong cùng tab. Với `ASM09_TV2_26` của Giang ngày 03/12, checkout từ tab cũ hiển thị một máy, trong khi server đã ghi hai máy. `ASM09_TV2_27` của Giang dùng độ trễ mạng toàn trang và checkout vẫn hiển thị đúng hai máy. Nhóm cần giữ rõ điều kiện của từng ca và đối chiếu nguyên nhân làm checkout lấy trạng thái cũ trước khi quyết định cách đếm hai lỗi.
- **Hai dạng lỗi cập nhật:** DDV-THU-08 có cập nhật thành công nhưng checkout dùng dữ liệu cũ. DDV-THU-09 có cập nhật thất bại và UI không báo hoặc hoàn tác. Cần giữ bằng chứng kết quả của lần cập nhật để phân biệt.
- **Phạm vi còn mở:** Tồn kho, giá, phương thức thanh toán và nội dung chính sách có thể đổi. Kết luận dựa trên ngày ghi nhận. Các dòng Candidate, Inconclusive và Not Reproduced cần bằng chứng mới trước khi tính vào tối thiểu của thành viên.
