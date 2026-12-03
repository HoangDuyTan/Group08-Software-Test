# Assignment 10 · Phân tích defect nhóm 08

Đối chiếu ngày **03/12/2026** với [Google Sheets Defect List](https://docs.google.com/spreadsheets/d/17VeFD6110NPpneF5JzfU9Wwv2ukMvzr5ERXA5gat26E/edit?usp=drive_link) và [bộ lỗi mới của Thư](../Test%20Report%20-%20Group08/23130318_TranThiMinhThu_ASM09/Assignment9_TranThiMinhThu_23130318.xlsx). Nhóm có **50 dòng báo cáo**, 10 dòng mỗi người. Tổng số defect độc lập đủ bằng chứng vẫn cần xác nhận theo trạng thái, hiện tượng và đối chứng của từng dòng.

| Thành viên | Phạm vi | Dòng trên Sheet | High / Medium / Low trên Sheet | Trạng thái tại thời điểm đọc |
| --- | --- | ---: | --- | --- |
| Phạm Minh Đức | F01–F03 | 10 | 0 / 6 / 4 | 5 Inconclusive, 4 Not Reproduced, 1 Candidate chờ xác minh. |
| Nguyễn Trường Giang | F04–F06 | 10 | 4 / 6 / 0 | 10 Open – Reproduced theo Sheet. |
| Hoàng Duy Tân | F07–F09 | 10 | 2 / 7 / 1 | 8 Open, 1 cần rà lại kỳ vọng UX và 1 tái hiện gián đoạn. |
| Nguyễn Văn Anh Hàn | F10–F12 | 10 | 3 / 5 / 2 | 10 Open theo Sheet. |
| Trần Thị Minh Thư | F13–F15 | 10 | 4 / 6 / 0 | Sheet đang là bản cũ. Bản 03/12 có 3 High, 7 Medium. |
| **Tổng theo Sheet** | **F01–F15** | **50** | **13 / 30 / 7** | Thống kê dòng, gồm cả lỗi chưa đủ điều kiện xác nhận. |

Khi thay đúng 10 dòng của Thư bằng bộ 03/12, tổng mức độ theo các dòng sẽ là **12 High, 31 Medium, 7 Low**. Ba mã THU-07, THU-08, THU-10 giữ nguyên nhưng nội dung thay đổi. Mục lục và ảnh trong repo phải được đối chiếu theo bộ ngày 03/12 khi bảo vệ.

| Mã | Chồng lấn của bản đang trên Sheet | Hiện tượng trong bản 03/12 |
| --- | --- | --- |
| DDV-THU-07 | DDV-GIANG-04, checkout từ tab giỏ đang giữ số lượng cũ | Focus bàn phím sang nút ĐẶT HÀNG ở nền trong lúc panel thanh toán đang mở. |
| DDV-THU-08 | DDV-GIANG-10, mua một dòng khi giỏ có hai dòng cùng SKU | Checkout dùng trạng thái cũ trong cùng tab khi phản hồi cập nhật số lượng chưa được UI nhận. Cần đối chiếu với DDV-GIANG-04 theo mục rủi ro. |
| DDV-THU-10 | DDV-GIANG-03, bỏ sót tiền tiết kiệm của gói đi kèm | Hệ thống báo không có gói trả góp khi báo giá gặp lỗi tải. |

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

## Phân loại bộ F13–F15 kiểm chứng ngày 03/12

| Defect | Chức năng | Nhóm chính | Severity | Testcase cơ sở liên quan |
| --- | --- | --- | --- | --- |
| DDV-THU-01 | F13 | Nghiệp vụ số tiền báo giá | Medium | DDV_F13_021 |
| DDV-THU-02 | F13 | Tích hợp danh sách loại thẻ | Medium | DDV_F13_018 |
| DDV-THU-03 | F13 | Quản lý trạng thái danh sách ngân hàng | Medium | DDV_F13_019 |
| DDV-THU-04 | F13 | Tích hợp lựa chọn và báo giá | High | DDV_F13_018 |
| DDV-THU-05 | F14 | Xử lý ngoại lệ kết nối | High | DDV_F14_026 |
| DDV-THU-06 | F14 | Nghiệp vụ tại ngưỡng 40 triệu | Medium | DDV_F14_019 |
| DDV-THU-07 | F14 | Quản lý focus bàn phím | Medium | DDV_F14_029 |
| DDV-THU-08 | F15 | Tích hợp trạng thái giỏ và checkout | High | DDV_F15_028, DDV_F15_023 |
| DDV-THU-09 | F15 | Quản lý trạng thái khi ghi thất bại | Medium | DDV_F15_023 |
| DDV-THU-10 | F13 | Phân biệt lỗi tải và không có kết quả | Medium | DDV_F13_018 |

Theo nhóm chính: nghiệp vụ 2, tích hợp 3, quản lý trạng thái 3 và xử lý ngoại lệ 2. Bảng dùng một nhóm chính mỗi lỗi để tránh đếm lặp. Theo chức năng: F13 có 5, F14 có 3, F15 có 2.

## Bốn lỗi tiêu biểu

| Defect | Hiện tượng và ảnh hưởng đã quan sát | Giả thuyết cần đội phát triển xác nhận | Hướng xử lý và kiểm tra lại |
| --- | --- | --- | --- |
| **DDV-THU-01** | Dòng Gốc + Lãi hiện 3.992.000 ₫ thay vì 4.373.136 ₫ trong cùng gói Home Credit. Người dùng có thể hiểu sai khoản phải hoàn trả theo dòng này. Tổng cuối chưa được kết luận sai. | Trường hiển thị có thể lấy tiền gốc thay vì tổng tiền gốc và lãi. | Bind trường theo đúng ý nghĩa báo giá. Đối chiếu gói có lãi và gói 0%, với cùng giá, kỳ hạn và tỷ lệ trả trước. |
| **DDV-THU-05** | Sau khi kết nối trở lại, mở panel thanh toán ba lần vẫn trống. Vào checkout lại thì danh sách xuất hiện. Khách có thể không biết cách tiếp tục. | Lần lỗi có thể để dữ liệu rỗng trong phiên hiện tại và panel không yêu cầu tải lại. | Hiển thị lỗi tải và nút thử lại. Kiểm tra mạch offline → online trong cùng phiên checkout và bảo toàn phương thức đã chọn. |
| **DDV-THU-07** | Tab tới nút ĐẶT HÀNG ở nền dù bộ chọn đang mở. Người dùng thao tác bàn phím không được giữ trong vùng đang tương tác. | Panel có thể thiếu việc chuyển focus vào khi mở và trả focus về nút mở khi đóng. | Đưa focus vào panel, giữ thứ tự Tab và Shift+Tab trong panel, trả focus khi đóng. Retest Escape và bàn phím. |
| **DDV-THU-08** | Giỏ cho thấy 2 máy và 9.980.000 ₫, checkout hiện 1 máy và 4.990.000 ₫ trong lúc cập nhật giỏ chưa đồng bộ ở trình duyệt. Máy chủ đã lưu số lượng 2 trong lượt đối chứng. | Checkout có thể lấy ảnh chụp trạng thái trước khi cập nhật giỏ hoàn tất. | Đồng bộ giỏ trước khi chuyển bước và đọc lại dữ liệu giỏ tại checkout. Retest với cập nhật đang chờ và so với đối chứng sau khi tải xong. |

Ảnh theo mã lỗi nằm trong [minh chứng 03/12](../Test%20Report%20-%20Group08/23130318_TranThiMinhThu_ASM09/current-20261203/evidence/). Các ca chỉ quan sát báo giá và checkout nháp.

## Rủi ro và việc cần đối chiếu

- **Lượt tích hợp 03/12:** Kịch bản DDV-DUC-10 ghi nhận mất sản phẩm đã chọn sau khi cập nhật danh sách so sánh ở tab khác. Playwright lưu một lần quan sát dưới trạng thái `DEFECT_CANDIDATE`. Cần lặp lại và đối chứng trước khi cập nhật trạng thái trên Sheet chung. Năm kịch bản ASM09 của Đức bị Skip do điều kiện chạy và bốn kịch bản không tái hiện lỗi trong lượt này.
- **Chồng lấn hiện tượng:** DDV-THU-08 xuất hiện khi chỉ trì hoãn phản hồi cập nhật giỏ đã thành công trong cùng tab. Với `ASM09_TV2_26` của Giang ngày 03/12, checkout từ tab cũ hiển thị một máy, trong khi server đã ghi hai máy. `ASM09_TV2_27` của Giang dùng độ trễ mạng toàn trang và checkout vẫn hiển thị đúng hai máy. Nhóm cần giữ rõ điều kiện của từng ca và đối chiếu nguyên nhân làm checkout lấy trạng thái cũ trước khi quyết định cách đếm hai lỗi.
- **Hai dạng lỗi cập nhật:** DDV-THU-08 có cập nhật thành công nhưng checkout dùng dữ liệu cũ. DDV-THU-09 có cập nhật thất bại và UI không báo hoặc hoàn tác. Cần giữ bằng chứng kết quả của lần cập nhật để phân biệt.
- **Phạm vi còn mở:** Tồn kho, giá, phương thức thanh toán và nội dung chính sách có thể đổi. Kết luận dựa trên ngày ghi nhận. Các dòng Candidate, Inconclusive và Not Reproduced cần bằng chứng mới trước khi tính vào tối thiểu của thành viên.
