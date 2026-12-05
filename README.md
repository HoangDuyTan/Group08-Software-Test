# Group08 · Final Project – Software Testing

Nhóm 08 kiểm thử [Di Động Việt](https://didongviet.vn/) bằng Node.js, TypeScript, Playwright Test và Chromium. Dự án gồm phân tích chức năng, thiết kế ca, kiểm thử tự động, báo cáo thực thi và phân tích defect. Repository, tài liệu làm việc chung và hồ sơ nộp bài được liệt kê trong [group08.txt](group08.txt).

## Thành viên và phạm vi

| MSSV | Thành viên | Chức năng | Ca chức năng | Kịch bản ASM09 | Lệnh chạy |
| --- | --- | --- | ---: | ---: | --- |
| 23130067 | Phạm Minh Đức | F01–F03 | 90 | 10 | `npm run test:asm10 -- 23130067` |
| 23130082 | Nguyễn Trường Giang | F04–F06 | 90 | 46 | `npm run test:asm10 -- 23130082` |
| 23130291 | Hoàng Duy Tân | F07–F09 | 90 | 93 | `npm run test:asm10 -- 23130291` |
| 23130087 | Nguyễn Văn Anh Hàn | F10–F12 | 100 | 11 | `npm run test:asm10 -- 23130087` |
| 23130318 | Trần Thị Minh Thư | F13–F15 | 90 | 10 | `npm run test:asm10 -- 23130318` |
| **Cả nhóm** | **5 thành viên** | **F01–F15** | **460** | **170** | `npm run test:asm10 -- all` |

## Cấu trúc repository

```text
Group08-Software-Test/
├── group08.txt
├── README.md
├── .gitignore
├── package.json / package-lock.json
├── playwright.config.ts / playwright.asm09.config.ts / playwright.asm10.config.ts
├── test-scripts/
│   ├── 23130067_PhamMinhDuc_TestScripts/
│   │   ├── F01/
│   │   ├── F02/
│   │   ├── F03/
│   │   └── ASM09/
│   ├── 23130082_NguyenTruongGiang_TestScripts/
│   │   ├── F04/
│   │   ├── F05/
│   │   ├── F06/
│   │   └── ASM09/
│   ├── 23130291_HoangDuyTan_TestScripts/
│   │   ├── F07/
│   │   ├── F08/
│   │   ├── F09/
│   │   └── ASM09/
│   ├── 23130087_NguyenVanAnhHan_TestScripts/
│   │   ├── F10/
│   │   ├── F11/
│   │   ├── F12/
│   │   └── ASM09/
│   └── 23130318_TranThiMinhThu_TestScripts/
│       ├── F13/
│       ├── F14/
│       ├── F15/
│       └── ASM09/
├── test-data/                       # Dành cho fixture dùng chung
├── scripts/                         # Chạy suite và tổng hợp kết quả
├── docs/                            # Phân tích, kế hoạch và workbook nhóm
├── Test Report - Group08/           # Báo cáo, log và minh chứng F01–F15
└── screenshots/                     # Ảnh website và ảnh đóng góp GitHub
```

Các helper dùng chung nằm trong thư mục thành viên tương ứng. Dữ liệu hiện hành nằm trong spec hoặc biến môi trường của fixture được phép. Thư mục báo cáo giữ đường dẫn mà Sheet chung đang dùng để dẫn tới minh chứng.

## Cài đặt và chạy test

Chạy các lệnh tại **thư mục gốc repository**. Trên PowerShell, dùng `npm.cmd` và `npx.cmd` nếu máy chặn script `.ps1`.

```powershell
npm ci
npx playwright install chromium
npm run test:asm10 -- all --list
npm run test:asm10 -- all
```

Thêm `--list` vào lệnh của một thành viên để xem các ca được chọn. Bộ tích hợp chạy một worker và 0 retry. Có thể chọn riêng 15 chức năng, một chức năng hoặc một ID.

```powershell
npm run test:asm10 -- functions
npx playwright test test-scripts/23130291_HoangDuyTan_TestScripts/F08
npm run test:asm10 -- 23130291 --grep "DDV_F08_014"
```

Dùng dữ liệu tổng hợp và fixture được phép. Các luồng trên website thực tế dừng trước khi đặt đơn hoặc thanh toán. Ghi rõ lý do Skipped/Blocked nếu thiếu điều kiện chạy. Khi chia sẻ minh chứng, loại bỏ cookie, thông tin đăng nhập và dữ liệu khách hàng.

## Báo cáo và minh chứng

Mở Google Drive của nhóm để xem báo cáo, ảnh chụp màn hình, log và minh chứng đã lưu ở đó. Mục lục trên GitHub dẫn đến báo cáo theo từng chức năng và thư mục Drive của từng thành viên. [Google Drive nhóm — Test Reports và Evidence](https://drive.google.com/drive/folders/1h6d84iS89yu4RRQoEA78ZFVsldzi3NmO?usp=sharing) · [Mục lục báo cáo trên GitHub](Test%20Report%20-%20Group08/REPORT_INDEX.md)

Lệnh `test:asm10` lưu báo cáo trong `test-results/asm10/<run-id>/`. Playwright in mã lượt khi bắt đầu. Lệnh `npm test` lưu báo cáo lần chạy gần nhất trong `test-results/latest/`, có thể mở bằng `npm run test:report`.

| Nội dung | Tệp trong cùng mã lượt ASM10 |
| --- | --- |
| HTML và đính kèm | `html-report/index.html` và `html-report/data/` |
| Kết quả máy đọc | `group08-results.json`, `group08-junit.xml` |
| Tổng hợp thực thi | `GroupSuite_Summary.md` |
| Console, phiên bản và thời gian | `run.log`, `run.json` |
| Ảnh, trace và video khi lỗi | `artifacts/` |

```powershell
npx playwright show-report "test-results/asm10/<run-id>/html-report"
```

Dùng cùng mã lượt khi tổng hợp Passed, Failed, Skipped và thời gian. Khi phân tích một ca Failed, đối chiếu assertion, log và ảnh trước khi xác định nguyên nhân. Khi đưa HTML lên Drive, đính kèm cả thư mục `html-report/` cùng JSON, JUnit, log và bản tổng hợp.

Các ảnh có sẵn trong repository gồm ảnh lúc kiểm thử và ảnh lịch sử đóng góp. [Ảnh kiểm thử website](screenshots/website/) · [Ảnh đóng góp GitHub](screenshots/github/)

Công cụ chạy và kiểm tra lại bộ cũ lần lượt là `scripts/run-group-suite.ps1` và `scripts/rerun-failed.ps1`. Log mới nằm trong `test-results/logs/`. [Mẫu tổng hợp lần chạy lại](Test%20Report%20-%20Group08/logs/FLAKY_RERUN_LOG.md)

## Tài liệu và bàn giao

- Phân tích chức năng, thiết kế ca và phương án kiểm thử F01–F15. [Phân tích và thiết kế](docs/ASM10_FUNCTION_ANALYSIS.md) · [Kế hoạch automation](docs/Group08_AutomationPlan.md)
- Tổng hợp số lượng, mức độ, tình trạng tái hiện và 5 trường hợp đại diện. [Phân tích defect nhóm](docs/ASM10_DEFECT_ANALYSIS.md)
- Tài liệu làm việc và trình bày của nhóm. [Google Sheets — Phân tích, kịch bản và testcase](https://docs.google.com/spreadsheets/d/1WYTf0Kv9sEbFEg6cAJDkyouQqcSVH--3gslo3YVPvbg/edit?usp=sharing) · [Google Sheets — Phân công và tiến độ](https://docs.google.com/spreadsheets/d/1HmWLgJCfOVUgXjfJmq-9fXf3Om0CA4pK41KKhC7dDto/edit?usp=sharing) · [Google Sheets — Danh sách defect](https://docs.google.com/spreadsheets/d/1Ijwl2mgbU_v6nsvm5Vwxjb-YKZ0LjR1D3teh2NuoOoo/edit?usp=sharing) · [Google Slides — Bài trình bày](https://docs.google.com/presentation/d/1PxLU-p-fxQHBWPXLbztjLBNkoec6HXM3E_8KpeFEFQc/edit?usp=sharing)
- Danh sách đầy đủ các liên kết nộp bài và tài khoản thành viên. [group08.txt](group08.txt)

Mỗi thành viên cập nhật phần được giao trên tài liệu chung, dùng nhánh riêng và tạo Pull Request vào `dev`. Các PR tích hợp gồm [Đức #40](https://github.com/HoangDuyTan/Group08-Software-Test/pull/40), [Giang #35](https://github.com/HoangDuyTan/Group08-Software-Test/pull/35), [Tân #39](https://github.com/HoangDuyTan/Group08-Software-Test/pull/39), [Hàn #41](https://github.com/HoangDuyTan/Group08-Software-Test/pull/41) và [Thư #43](https://github.com/HoangDuyTan/Group08-Software-Test/pull/43).
