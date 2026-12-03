# Assignment 10 · Chạy bộ kiểm thử tích hợp

Bộ Playwright của nhóm có các thư mục `MaSV_HoTen_TestScripts` cho cả năm thành viên. Tại ngày 03/12/2026, Playwright thu thập 630 test trong 20 file. Phạm vi gồm 460 ca chức năng F01–F15 và 170 kịch bản ASM09.

## Cài đặt và chạy

```powershell
cd 'Automation Testing Project - Group08'
npm ci
npx playwright install chromium
npm run test:asm10 -- all --list
npm run test:asm10 -- all
```

Dùng `functions` để chạy 15 spec chức năng hoặc dùng MSSV để chạy cả chức năng và ASM09 của một thành viên. Xem [các lệnh theo MSSV](../README.md#5-chạy-assignment-10). Lượt chạy dùng một worker và không retry. Suite chạy trực tiếp trên Di Động Việt nên thời gian phụ thuộc phản hồi của website, dữ liệu và điều kiện của từng ca.

## Đọc kết quả

Đường dẫn `test-results/asm10/<run-id>/` in ra khi bắt đầu. `run.json` ghi phạm vi, phiên bản Git, dấu hiệu thay đổi cục bộ, thời gian và mã thoát. Khi Playwright hoàn tất, script kiểm tra tổng JSON và JUnit rồi tạo `GroupSuite_Summary.md`. Mở `html-report/index.html` để đi từ testcase tới log, ảnh và trace đính kèm. Một số script ASM09 của thành viên còn xuất ảnh riêng tại thư mục minh chứng của họ.

- [Mục lục Report và Evidence](../Test%20Report%20-%20Group08/REPORT_INDEX.md) ghi nguồn của từng bộ kết quả.
- Khi Fail hoặc Skipped, đối chiếu assertion, log, ảnh và điều kiện của ca. Các nhóm nguyên nhân trong báo cáo tự động là phân loại sơ bộ. Ca ASM09 Passed có thể xác nhận rằng hiện tượng lỗi mô tả trong test đã tái hiện.
- Khi tải lên Drive chung, giữ cả `html-report/` cùng file JSON, JUnit, log, metadata và bảng tổng hợp của một mã chạy. Các ca đính kèm ảnh, video và trace cần thư mục `html-report/data/` đi kèm.

## Tài liệu nộp

Function Analysis, Test Scenarios và Test Cases, Task Assignment & Progress, cùng `Group08_Defects` dùng các Sheet chung được dẫn trong [group08.txt](../group08.txt). Mỗi thành viên cập nhật phần mình và đối chiếu trạng thái với bằng chứng. Chốt link Drive minh chứng và quyền truy cập của giảng viên trên tài liệu nhóm trước khi nộp. Người phụ trách từng phần ghi commit và Pull Request trên branch của mình.
