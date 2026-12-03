# Group08 – Final Project: Software Testing (Assignment 10)

**Website kiểm thử:** https://didongviet.vn/  
**GitHub:** https://github.com/HoangDuyTan/Group08-Software-Test  
**Công nghệ:** Playwright Test, TypeScript, Chromium  
**Automation Test Plan:** [Kế hoạch nhóm](Automation%20Testing%20Project%20-%20Group08/Group08_AutomationPlan.md).

## 1. Tổng quan dự án

Nhóm 08 kiểm thử website Di Động Việt với 15 chức năng (F01–F15), phân công cho 5 thành viên, mỗi thành viên phụ trách 3 chức năng. Phạm vi bao gồm Function Analysis, Test Scenarios, Test Cases, Automation Test Scripts, Test Execution Reports và Defect Reports. Các kết quả và minh chứng Assignment 7–9 tiếp tục được lưu giữ để đối chiếu lịch sử.

## 2. Thành viên và phân công

| Mã sinh viên | Thành viên | Chức năng | Thư mục test hiện tại |
|---|---|---|---|
| 23130067 | Pham Minh Duc | F01, F02, F03 | `tests/23130067_PhamMinhDuc_TestScripts/` |
| 23130082 | Nguyen Truong Giang | F04, F05, F06 | `tests/23130082_NguyenTruongGiang_TestScripts/` |
| 23130291 | Hoang Duy Tan | F07, F08, F09 | `tests/23130291_HoangDuyTan_TestScripts/` |
| 23130087 | Nguyen Van Anh Han | F10, F11, F12 | `tests/23130087_NguyenVanAnhHan_TestScripts/` |
| 23130318 | Tran Thi Minh Thu | F13, F14, F15 | `tests/23130318_TranThiMinhThu_TestScripts/` |

Tên thư mục trong bảng phản ánh cấu trúc project lúc tạo README; việc đổi tên thư mục của thành viên khác cần có sự thống nhất của nhóm.

## 3. Cấu trúc repository

```text
Group08-Software-Test/
├── README.md                        # Hướng dẫn dự án
├── group08.txt                      # 8 loại liên kết/thông tin theo đề
├── docs/                            # Excel, tài liệu và bản lưu lịch sử
│   └── history/                     # Bản README trước khi chỉnh sửa
├── Automation Testing Project - Group08/
│   ├── package.json / package-lock.json
│   ├── playwright.config.ts
│   ├── playwright.asm09.config.ts
│   ├── playwright.asm10.config.ts
│   ├── Group08_AutomationPlan.md    # Kế hoạch kiểm thử tự động
│   ├── tests/                        # Scripts và helper theo thành viên
│   ├── scripts/                      # Công cụ chạy suite và xuất report
│   └── test-data/                    # Hướng dẫn dữ liệu kiểm thử
├── Test Report - Group08/           # Report và kết quả chạy cũ
├── Envidence - Group08/             # Giữ tên gốc để không hỏng liên kết
└── playwright-report/               # Report Playwright lịch sử
```

Một số report cũ cũng nằm trong thư mục `Automation Testing Project - Group08/`. Chúng được giữ nguyên vị trí phục vụ minh chứng, không được tự coi là kết quả của cùng một lần chạy.

## 4. Cài đặt môi trường

Máy cần Node.js, npm và Chromium. Trong PowerShell, **chuyển vào thư mục chứa `package.json`** trước khi chạy lệnh npm:

```powershell
cd "Automation Testing Project - Group08"
npm ci
npx playwright install chromium
npm run test:list
```

Nếu PowerShell chặn `npm.ps1` hoặc `npx.ps1`, dùng `npm.cmd` hoặc `npx.cmd` cho các lệnh bên dưới. File `package.json` nằm trong thư mục dự án Playwright.

## 5. Chạy Assignment 10

Chạy từ thư mục `Automation Testing Project - Group08`. Thêm `--list` để xem phạm vi trước khi thực thi.

```powershell
# Kiểm tra danh sách toàn bộ suite
npm run test:asm10 -- all --list

# Full suite nhóm gồm F01–F15 và các file ASM09
npm run test:asm10 -- all

# Riêng 15 chức năng
npm run test:asm10 -- functions
```

| Phần chạy | Lệnh |
|---|---|
| Phạm Minh Đức | `npm run test:asm10 -- 23130067` |
| Nguyễn Trường Giang | `npm run test:asm10 -- 23130082` |
| Nguyễn Văn Anh Hàn | `npm run test:asm10 -- 23130087` |
| Hoàng Duy Tân | `npm run test:asm10 -- 23130291` |
| Trần Thị Minh Thư | `npm run test:asm10 -- 23130318` |

Mỗi lệnh theo MSSV chạy cả spec chức năng và ASM09 của thành viên tương ứng. Khi chuẩn bị demo chỉ một chức năng của Thư, dùng `npm run test:f13`, `npm run test:f14` hoặc `npm run test:f15`.

Chạy một test case cụ thể:

```powershell
npm run test:asm10 -- 23130291 --grep "DDV_F08_014"
```

**An toàn dữ liệu:** Dùng dữ liệu giả lập và fixture được phép sử dụng. Không tự đặt đơn, thanh toán hoặc sử dụng dữ liệu thật của khách hàng trên production. Khi không có fixture hợp lệ, ghi đúng trạng thái Skipped/Blocked.

## 6. Test Execution Report và Evidence

Lệnh Assignment 10 tạo một thư mục `test-results/asm10/<run-id>/` bên trong dự án Playwright. Đường dẫn cụ thể in ngay khi bắt đầu. Mỗi thư mục tương ứng một lượt chạy.

| Loại minh chứng | Đường dẫn |
|---|---|
| HTML Report | `html-report/index.html` |
| JSON Result / JUnit XML | `group08-results.json` / `group08-junit.xml` |
| Test Execution Report | `GroupSuite_Summary.md` |
| Console và thông tin lượt chạy | `run.log` / `run.json` |
| Ảnh, trace, video khi lỗi | `artifacts/` và đính kèm trong HTML |

```powershell
npx playwright show-report "test-results/asm10/<run-id>/html-report"
```

Trước khi nộp, lấy số tổng, Passed, Failed, Skipped và thời gian từ cùng một mã chạy. Khi Fail, mở assertion, ảnh, trace và log trước khi phân loại thành lỗi website, lỗi script, lỗi môi trường hay thiếu fixture. Xem [mục lục report](Test%20Report%20-%20Group08/REPORT_INDEX.md) để phân biệt báo cáo mới và lịch sử.

## 7. Tài liệu chung và Defect List

File `group08.txt` chứa các liên kết yêu cầu trong đề: GitHub, Google Sheets (Test Cases; Task Assignment & Progress; Defects), Google Slides, Google Drive minh chứng, website kiểm thử và danh sách thành viên kèm GitHub username.

- Mỗi thành viên cập nhật phần được giao trực tiếp trên tài liệu chung.
- Defect cần có bước tái hiện, dữ liệu đầu vào, Expected/Actual, Severity và evidence thực tế.
- Giữ nguyên toàn bộ screenshot, video, trace, log và report cũ phục vụ đối chiếu.
- [Phân tích và thiết kế kiểm thử của nhóm](docs/ASM10_FUNCTION_ANALYSIS.md) bao phủ F01–F15, kèm tình huống đại diện và phân bổ bộ chạy cho cả năm thành viên.
- [Phân tích defect nhóm](docs/ASM10_DEFECT_ANALYSIS.md) trình bày trạng thái đối chiếu với Sheet chung. Phần F13–F15 có [tài liệu chi tiết và minh chứng của Thư](docs/ASM10_23130318_F13_F15.md).

Đối chiếu Sheet ngày 03/12/2026 cho thấy 460 ca chức năng đã có ID. Các tab F07–F09 có cột Actual Result và Evidence riêng. Những tab khác cần đối chiếu ghi chú và report để hoàn thiện hai trường này. Khi cập nhật lên Sheet, mỗi thành viên dùng kết quả ngày chạy và minh chứng của chính testcase.

## 8. GitHub Workflow, Demo và bàn giao

Mỗi thành viên làm việc trên branch riêng, tự commit, push và tạo Pull Request. Nhánh `dev` đã tích hợp công việc của cả năm thành viên, thể hiện qua PR của [Đức #40](https://github.com/HoangDuyTan/Group08-Software-Test/pull/40), [Giang #35](https://github.com/HoangDuyTan/Group08-Software-Test/pull/35), [Tân #39](https://github.com/HoangDuyTan/Group08-Software-Test/pull/39), [Hàn #41](https://github.com/HoangDuyTan/Group08-Software-Test/pull/41) và [Thư #43](https://github.com/HoangDuyTan/Group08-Software-Test/pull/43).

Trước khi bảo vệ, đối chiếu phạm vi full suite, gắn report và minh chứng lên Drive, đồng thời bảo đảm giảng viên có quyền xem tài liệu và repository. Mỗi thành viên cần giải thích được phần script của mình và tái hiện ít nhất một defect.

Bản README trước khi cập nhật được giữ trong `docs/history/` và bản backup bên ngoài repository.
