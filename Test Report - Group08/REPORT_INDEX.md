# Group08 · Mục lục Test Report và Evidence

## Assignment 10

`npm run test:asm10 -- all` chạy trực tiếp trên Di Động Việt và tạo report theo mã lượt tại `Automation Testing Project - Group08/test-results/asm10/<run-id>/`. Ngày 03/12/2026, lệnh `--list` nhận đủ **630 test trong 20 file** gồm 460 ca chức năng và 170 kịch bản ASM09. Xem [hướng dẫn chạy và kiểm tra báo cáo](../docs/ASM10_FULL_SUITE_GUIDE.md).

Dùng `run.json` để đối chiếu phạm vi, phiên bản và thời điểm. Bảng `GroupSuite_Summary.md` được tạo khi đã có JSON, JUnit và HTML. Báo cáo nhóm lấy số liệu và tệp đính kèm từ cùng một mã lượt. Xem [Defect Analysis](../docs/ASM10_DEFECT_ANALYSIS.md) để đối chiếu tình trạng tái hiện, mức độ và nguy cơ trùng lỗi.

## Minh chứng theo thành viên

| Thành viên | Phạm vi | Báo cáo chức năng | Minh chứng defect |
| --- | --- | --- | --- |
| Phạm Minh Đức | F01–F03 | [F01](Evidence_F01/), [F02](Evidence_F02/), [F03](Evidence_F03/) có ảnh và log theo ca. | Trạng thái và tham chiếu trên [Defect List nhóm](https://docs.google.com/spreadsheets/d/17VeFD6110NPpneF5JzfU9Wwv2ukMvzr5ERXA5gat26E/edit?usp=drive_link). |
| Nguyễn Trường Giang | F04–F06 | [F04](Evidence_F04/playwright-report/index.html), [F05](Evidence_F05/playwright-report/index.html), [F06](Evidence_F06/playwright-report/index.html) | [Hồ sơ ASM09](23130082_NguyenTruongGiang_ASM09/) |
| Hoàng Duy Tân | F07–F09 | [F07](Evidence_F07/playwright-report/index.html), [F08](Evidence_F08/playwright-report/index.html), [F09](Evidence_F09/playwright-report/index.html) | [Hồ sơ ASM09](23130291_HoangDuyTan_ASM09/) |
| Nguyễn Văn Anh Hàn | F10–F12 | [F10](Evidence_F10/playwright-report/index.html), [F11](Evidence_F11/playwright-report/index.html), [F12](Evidence_F12/playwright-report/index.html) | [Hồ sơ ASM09](23130087_NguyenVanAnhHan_ASM09/) |
| Trần Thị Minh Thư | F13–F15 | [F13](Evidence_F13/playwright-report/index.html), [F14](Evidence_F14/playwright-report/index.html), [F15](Evidence_F15/playwright-report/index.html) | [Hồ sơ ASM09](23130318_TranThiMinhThu_ASM09/) · [Ảnh ngày 03/12](23130318_TranThiMinhThu_ASM09/current-20261203/evidence/) |

Các bộ theo chức năng và hồ sơ ASM09 lưu bằng chứng của từng thành viên vào những thời điểm riêng. Mở từng report hoặc log để xem kết quả, cấu hình và ngày chạy tương ứng.

## Báo cáo nhóm lưu từ các lượt trước

| Báo cáo | Phạm vi và thời điểm |
| --- | --- |
| [group08-results.json](group08-results.json) và [group08-junit.xml](group08-junit.xml) | Report lịch sử, JSON bắt đầu ngày 08/11/2026, 4 Skipped. |
| [GroupSuite_Summary.md](GroupSuite_Summary.md) | Bảng tổng hợp lịch sử của lượt ngày 06/11/2026, 460 ca. |
| `history/asm10-pre-final-20261114-185435-548188/` | Bản lưu cục bộ theo audit ngày 14/11, có thể không nằm trong checkout mới. |

Các bộ kết quả lịch sử thuộc những phạm vi và thời điểm khác nhau. Dùng báo cáo thư mục theo mã lượt mới để nộp kết quả full suite.
