# Assignment 10 · Phân tích chức năng và thiết kế kiểm thử nhóm 08

Nhóm kiểm thử 15 chức năng của Di Động Việt. Phân tích dưới đây tổng hợp phạm vi, dữ liệu và điều kiện kiểm tra từ [TestDesign và Test Cases dùng chung](https://docs.google.com/spreadsheets/d/1BwBAX3J3XSvE-aWFkWhW7gbV0rr_FUE12WIoas1YP_o/edit?usp=drive_link), đối chiếu với các spec đã tích hợp. Mỗi thành viên chịu trách nhiệm xác nhận quy tắc nghiệp vụ, kết quả và minh chứng của phần mình trên Sheet chung.

## Phân công và phạm vi thực thi

| Thành viên | Chức năng | Ca chức năng | Kịch bản ASM09 | Lệnh chạy |
| --- | --- | ---: | ---: | --- |
| Phạm Minh Đức | F01–F03 | 90 | 10 | `npm run test:asm10 -- 23130067` |
| Nguyễn Trường Giang | F04–F06 | 90 | 46 | `npm run test:asm10 -- 23130082` |
| Hoàng Duy Tân | F07–F09 | 90 | 93 | `npm run test:asm10 -- 23130291` |
| Nguyễn Văn Anh Hàn | F10–F12 | 100 | 11 | `npm run test:asm10 -- 23130087` |
| Trần Thị Minh Thư | F13–F15 | 90 | 10 | `npm run test:asm10 -- 23130318` |
| **Cả nhóm** | **F01–F15** | **460** | **170** | `npm run test:asm10 -- all` |

Số lượng lấy từ Playwright discovery ngày 03/12/2026. F10 có 40 ca, các chức năng còn lại có 30 ca mỗi chức năng. Dùng [mục lục báo cáo](../Test%20Report%20-%20Group08/REPORT_INDEX.md) để xác định kết quả thực thi theo từng mã lượt.

## Mục đích, đầu vào, luồng và kết quả

| Chức năng | Mục đích và đầu vào | Luồng chính và đầu ra | Quy tắc và ngoại lệ cần đối chiếu |
| --- | --- | --- | --- |
| **F01 · Tìm kiếm sản phẩm** | Giúp người dùng tìm sản phẩm bằng tên, hãng hoặc từ khóa một phần. | Nhập từ khóa, xem gợi ý hoặc mở trang kết quả. Sản phẩm và trạng thái rỗng phải tương ứng với truy vấn đang hiển thị. | Đối chiếu khoảng trắng, chữ hoa thường, truy vấn không khớp và phản hồi gợi ý sau khi đổi từ khóa. |
| **F02 · Lọc sản phẩm** | Thu hẹp danh mục theo hệ điều hành, giá, RAM và các tiêu chí khả dụng. | Chọn hoặc bỏ tiêu chí, rồi đối chiếu trạng thái bộ lọc và danh sách kết quả. | Kết hợp các nhóm tiêu chí theo cách UI công bố. Kiểm tra giá, tiêu chí đã bỏ và giới hạn của fixture khi một nhóm tùy chọn không có. |
| **F03 · So sánh sản phẩm** | So sánh các sản phẩm được chọn từ danh mục. | Thêm, bỏ hoặc chọn lại sản phẩm. Quan sát danh sách được chọn và các cột thông số tương ứng. | Giữ đúng sản phẩm và biến thể, kiểm tra giới hạn danh sách và trạng thái khi thao tác ở nhiều tab. |
| **F04 · Chọn biến thể** | Chọn màu, phiên bản hoặc dung lượng trước khi mua. | Chọn tổ hợp khả dụng. Đối chiếu tên, ảnh, SKU, giá và trạng thái bán. | Các thuộc tính hiển thị phải cùng thuộc biến thể đang chọn. Xử lý tổ hợp hết hàng, chưa mở bán hoặc cần đăng ký nhận thông tin. |
| **F05 · Giỏ hàng** | Quản lý SKU, số lượng và các dòng đã chọn. | Thêm sản phẩm, tăng giảm hoặc xóa, rồi đọc lại giỏ và tổng tiền. | Tính tiền theo SKU, số lượng và ưu đãi. Kiểm tra giới hạn tồn kho, giỏ trống và cập nhật bị từ chối. |
| **F06 · Mua ngay** | Chuyển đúng sản phẩm đã chọn vào checkout nháp. | Chọn sản phẩm hoặc dòng giỏ, bấm MUA NGAY và kiểm tra SKU, số lượng, gói đi kèm, tiền. | Checkout phải dùng dữ liệu giỏ phù hợp. Kiểm tra giỏ trống, thay đổi giỏ ở tab khác, quay lại và tiếp tục. |
| **F07 · Thông tin đặt hàng** | Thu thập tên, số điện thoại và thông tin phục vụ giao nhận. | Nhập dữ liệu tổng hợp, lưu thông tin nháp và đọc cảnh báo hoặc thông tin vừa lưu. | Kiểm tra trường bắt buộc, khoảng trắng, định dạng và độ dài. Giữ lựa chọn hợp lệ khi người dùng hủy lần sửa. |
| **F08 · Giao hàng và nhận tại cửa hàng** | Chọn hình thức nhận hàng, địa chỉ hoặc điểm nhận. | Chọn cách nhận, lọc tỉnh/phường hoặc tìm cửa hàng, xác nhận và xem tóm tắt. | Địa chỉ phụ thuộc địa bàn. Hủy bộ chọn giữ điểm nhận đã xác nhận. Kiểm tra tìm kiếm rỗng, refresh và đổi hình thức nhận. |
| **F09 · Tra cứu đơn** | Tra cứu đơn hàng hoặc đơn đặt cọc với mã và thông tin xác nhận phù hợp. | Chọn loại đơn, nhập mã và số điện thoại thử nghiệm. Đọc kết quả hoặc thông báo lỗi. | Kiểm tra dữ liệu thiếu, sai định dạng, mã không tồn tại và thay đổi loại đơn. Kiểm tra truy cập kết quả với fixture được phép sử dụng. |
| **F10 · Thu cũ đổi mới** | Chọn thiết bị và điều kiện để xem báo giá tham khảo. | Tìm và chọn model, phiên bản, màu, tình trạng. Đi tiếp hoặc quay lại trong form để đối chiếu báo giá. | Tổng theo đúng model, phân loại và trợ giá được công bố. Kiểm tra đầu vào không hợp lệ và việc giữ dữ liệu khi quay lại. |
| **F11 · Tìm cửa hàng** | Tìm chi nhánh theo địa bàn, từ khóa hoặc vị trí cho phép. | Lọc tỉnh/phường, tìm tên đường hoặc mở bản đồ chi nhánh. | Áp dụng đúng bộ lọc đang chọn, xử lý từ khóa không khớp và trường hợp từ chối quyền vị trí. |
| **F12 · Tư vấn doanh nghiệp** | Ghi nhận nhu cầu doanh nghiệp qua dữ liệu tên, công ty, số điện thoại, sản phẩm và số lượng. | Mở form, nhập dữ liệu thử và kiểm tra lỗi, điều kiện gửi hoặc dữ liệu đề nghị gửi bằng fixture đã chuẩn bị. | Kiểm tra trường bắt buộc, định dạng điện thoại, giới hạn độ dài và số lượng nguyên dương. |
| **F13 · Trả góp** | Xem báo giá theo SKU, đối tác, kỳ hạn và mức trả trước. | Chọn công ty tài chính hoặc thẻ tín dụng rồi thay đổi lựa chọn và đọc báo giá. | Báo giá phải khớp bộ lựa chọn hiện tại. Phân biệt không có gói với tải báo giá thất bại. |
| **F14 · Thanh toán** | Chọn phương thức ở checkout nháp theo giỏ và tổng tiền. | Mở danh sách, đọc trạng thái khả dụng, chọn và xác nhận hoặc hủy. | Xác nhận mới lưu, hủy giữ phương thức cũ. Kiểm tra hạn mức hiển thị và điều kiện COD theo chính sách của lượt thử. |
| **F15 · Giá khuyến mãi** | Đối chiếu giá, số lượng, tiết kiệm và ưu đãi theo SKU. | So sánh card, chi tiết, giỏ và checkout. Đổi biến thể hoặc số lượng và kiểm tra lại tổng. | Giá và tỷ lệ giảm phải theo biến thể. Kiểm tra giỏ rỗng, tải ảnh lỗi và chuyển bước khi giỏ đang cập nhật. |

## Tình huống kiểm thử đại diện

| Chức năng | Luồng chính | Biên, đầu vào, ngoại lệ hoặc trạng thái |
| --- | --- | --- |
| F01 | `DDV_F01_001` tìm theo tên đầy đủ | `DDV_F01_013` chữ hoa xen kẽ, `DDV_F01_025` khoảng trắng thừa |
| F02 | `DDV_F02_007` chọn hai tiêu chí | `DDV_F02_019` bỏ một tiêu chí, `DDV_F02_025` để bộ lọc rỗng |
| F03 | `DDV_F03_001` thêm sản phẩm vào so sánh | `DDV_F03_013` chọn ba sản phẩm và `DDV-DUC-10` đối chiếu trạng thái hai tab |
| F04 | `DDV_F04_013` chọn tổ hợp màu và dung lượng | `DDV_F04_001` chọn dung lượng nhỏ nhất, `DDV_F04_025` tổ hợp đăng ký nhận thông tin |
| F05 | `DDV_F05_001` thêm hàng vào giỏ | `DDV_F05_007` giảm từ hai xuống một, `DDV_F05_025` xóa hết hàng |
| F06 | `DDV_F06_001` mở checkout cho SKU đã chọn | `DDV_F06_019` bắt đầu từ giỏ trống, `DDV_F06_025` quay lại rồi tiếp tục |
| F07 | `DDV_F07_013` nhập điện thoại hợp lệ | `DDV_F07_001` để trống họ tên, `DDV_F07_007` nhập điện thoại chứa ký tự |
| F08 | `DDV_F08_007` chọn phường/xã theo thành phố | `DDV_F08_019` tìm thành phố không tồn tại, `DDV_F08_025` hủy tìm kiếm mới |
| F09 | `DDV_F09_025` chuyển giữa đơn hàng và đơn đặt cọc | `DDV_F09_007` mã quá ngắn, `DDV_F09_013` điện thoại có chữ |
| F10 | `DDV_F10_013` đối chiếu phép cộng giá | `DDV_F10_025` điện thoại chứa chữ, `DDV_F10_037` đổi màu trong form định giá |
| F11 | `DDV_F11_013` tìm theo địa chỉ cửa hàng | `DDV_F11_019` đổi tỉnh khi còn từ khóa, `DDV_F11_025` mở bản đồ rồi quay lại |
| F12 | `DDV_F12_001` mở form B2B | `DDV_F12_019` độ dài tên công ty 255/256 ký tự, `DDV_F12_025` số lượng tối thiểu |
| F13 | `DDV_F13_001` mở báo giá công ty tài chính | `DDV_F13_013` mức trả trước lớn nhất, `DDV-THU-10` lỗi tải báo giá |
| F14 | `DDV_F14_001` chọn COD | `DDV_F14_019` giỏ dưới ngưỡng 40 triệu, `DDV-THU-05` bộ chọn sau mất mạng |
| F15 | `DDV_F15_001` so giá card và chi tiết | `DDV_F15_019` reload chi tiết, `DDV_F15_025` xóa dòng giảm giá cuối |

Các ca có liên quan đến xác thực hoặc phân quyền dùng fixture được phép. Bộ kiểm thử checkout và trả góp xác minh đến bước nháp hoặc báo giá. Bước đặt đơn thật, thanh toán, OTP hoặc gửi liên hệ thực cần môi trường và dữ liệu thử phù hợp.

## Nguồn kết quả của nhóm

- Sheet Test Cases lưu 460 ID. Các tab F07–F09 có trường Actual Result và Evidence riêng tại lần rà soát 03/12/2026. Bổ sung hai trường này cho các tab còn lại từ report và minh chứng của từng ca.
- [Kế hoạch automation](../Automation%20Testing%20Project%20-%20Group08/Group08_AutomationPlan.md) nêu dữ liệu, cách chạy và lưu kết quả. [Hướng dẫn full suite](ASM10_FULL_SUITE_GUIDE.md) mô tả report theo mã lượt.
- [Defect Analysis](ASM10_DEFECT_ANALYSIS.md) tổng hợp cả năm thành viên, gồm số dòng báo cáo, mức độ, nhóm lỗi, chức năng và tình trạng kiểm chứng.
