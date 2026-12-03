# Group08 · Mục lục Test Report và Evidence

## Assignment 10

`npm run test:asm10 -- all` chạy trực tiếp trên Di Động Việt và tạo report theo mã lượt tại `Automation Testing Project - Group08/test-results/asm10/<run-id>/`. Ngày 03/12/2026, lệnh `--list` nhận đủ **630 test trong 20 file** gồm 460 ca chức năng và 170 kịch bản ASM09. Xem [hướng dẫn chạy và kiểm tra báo cáo](../docs/ASM10_FULL_SUITE_GUIDE.md).

Dùng `run.json` để đối chiếu phạm vi, phiên bản và thời điểm. Bảng `GroupSuite_Summary.md` được tạo khi đã có JSON, JUnit và HTML. Báo cáo nhóm lấy số liệu và tệp đính kèm từ cùng một mã lượt. Xem [Defect Analysis](../docs/ASM10_DEFECT_ANALYSIS.md) để đối chiếu tình trạng tái hiện, mức độ và nguy cơ trùng lỗi.

## Minh chứng đã lưu

| Báo cáo | Phạm vi và thời điểm |
| --- | --- |
| [F13](Evidence_F13/playwright-report/index.html), [F14](Evidence_F14/playwright-report/index.html), [F15](Evidence_F15/playwright-report/index.html) | 30 Passed mỗi chức năng trong các lượt riêng ngày 25/11/2026. Các báo cáo HTML này chứa ảnh nhúng. |
| [ASM09 của Thư](23130318_TranThiMinhThu_ASM09/current-20261203/evidence/) | Ảnh từng defect trong lượt kiểm chứng 03/12/2026. Xem thêm [Defect workbook](23130318_TranThiMinhThu_ASM09/Assignment9_TranThiMinhThu_23130318.xlsx). |
| [group08-results.json](group08-results.json) và [group08-junit.xml](group08-junit.xml) | Report lịch sử, JSON bắt đầu ngày 08/11/2026, 4 Skipped. |
| [GroupSuite_Summary.md](GroupSuite_Summary.md) | Bảng tổng hợp lịch sử của lượt ngày 06/11/2026, 460 ca. |
| `history/asm10-pre-final-20261114-185435-548188/` | Bản lưu cục bộ theo audit ngày 14/11, có thể không nằm trong checkout mới. |

Các bộ kết quả lịch sử thuộc những phạm vi và thời điểm khác nhau. Dùng báo cáo thư mục theo mã lượt mới để nộp kết quả full suite.
