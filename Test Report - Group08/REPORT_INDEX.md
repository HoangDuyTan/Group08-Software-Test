# Group08 · Mục lục Test Report và Evidence

## Assignment 10

Chạy `npm run test:asm10 -- all` tại gốc repository để tạo report theo mã lượt trong `test-results/asm10/<run-id>/`. Phạm vi gồm 460 ca chức năng và 170 kịch bản ASM09 trong 20 spec. Xem [hướng dẫn chạy và kiểm tra báo cáo](../README.md#báo-cáo-và-minh-chứng).

Dùng `run.json` để đối chiếu phạm vi, phiên bản và thời điểm. Bảng `GroupSuite_Summary.md` được tạo khi đã có JSON, JUnit và HTML. Báo cáo nhóm lấy số liệu và tệp đính kèm từ cùng một mã lượt. Xem [Defect Analysis](../docs/ASM10_DEFECT_ANALYSIS.md) để đối chiếu tình trạng tái hiện, mức độ và nguy cơ trùng lỗi.

| Nguồn | Tổng | Passed | Failed | Skipped | Thời gian |
| --- | ---: | ---: | ---: | ---: | --- |
| Tab Test Report, đối chiếu 04/12, tổng hợp theo ID từ nhiều lượt | 460 | 429 | 9 | 22 | Xem ngày chạy theo ID trên [Test Cases nhóm](https://docs.google.com/spreadsheets/d/1WYTf0Kv9sEbFEg6cAJDkyouQqcSVH--3gslo3YVPvbg/edit?usp=sharing) |
| Full suite cục bộ ngày 03/12, mã `20261203T072656572Z-8952` | 630 | 483 | 96 | 51 | 6.968,8 giây |

Lượt 03/12 được chạy trên Chromium, một worker và 0 retry tại mốc `a5e8a68` với thay đổi cục bộ. Trong 579 ca đã chạy, 83,42% Passed và 16,58% Failed. F01–F15 có 374 Passed, 60 Failed, 26 Skipped. ASM09 có 109 Passed, 36 Failed, 25 Skipped. Tên ca, lỗi quan sát và phân loại sơ bộ nằm trong `GroupSuite_Summary.md` của cùng mã lượt. Báo cáo này đang có ở máy thực thi. Đối chiếu ngày 04/12, phần tổng hợp trên Slides và Task Assignment & Progress vẫn ghi tình trạng chờ đối chiếu báo cáo 630 test trên Drive. Xem [Google Slides nhóm](https://docs.google.com/presentation/d/1PxLU-p-fxQHBWPXLbztjLBNkoec6HXM3E_8KpeFEFQc/edit?usp=sharing), [Task Assignment & Progress](https://docs.google.com/spreadsheets/d/1HmWLgJCfOVUgXjfJmq-9fXf3Om0CA4pK41KKhC7dDto/edit?usp=sharing) và [Drive minh chứng nhóm](https://drive.google.com/drive/folders/1h6d84iS89yu4RRQoEA78ZFVsldzi3NmO?usp=sharing).

## Minh chứng theo thành viên

| Thành viên | Phạm vi | Báo cáo chức năng | Minh chứng defect | Hồ sơ trên Drive chung |
| --- | --- | --- | --- | --- |
| Phạm Minh Đức | F01–F03 | [F01](Evidence_F01/), [F02](Evidence_F02/), [F03](Evidence_F03/) có ảnh và log theo ca. | [Defect List nhóm](https://docs.google.com/spreadsheets/d/1Ijwl2mgbU_v6nsvm5Vwxjb-YKZ0LjR1D3teh2NuoOoo/edit?usp=sharing) | [23130067](https://drive.google.com/drive/folders/1XfUzBA0onnT_s3ykRmnuLzZI3Ho7oRY7) |
| Nguyễn Trường Giang | F04–F06 | [F04](Evidence_F04/playwright-report/index.html), [F05](Evidence_F05/playwright-report/index.html), [F06](Evidence_F06/playwright-report/index.html) | [Hồ sơ ASM09](23130082_NguyenTruongGiang_ASM09/) | [23130082](https://drive.google.com/drive/folders/1jhxE3Xjh3dbeoeFBbItBgnCtT4uZb2C5) |
| Hoàng Duy Tân | F07–F09 | [F07](Evidence_F07/playwright-report/index.html), [F08](Evidence_F08/playwright-report/index.html), [F09](Evidence_F09/playwright-report/index.html) | [Hồ sơ ASM09](23130291_HoangDuyTan_ASM09/) | [23130291](https://drive.google.com/drive/folders/1iO16Z45ngrmnf8KfGmVByYFtKVKm-VXk) |
| Nguyễn Văn Anh Hàn | F10–F12 | [F10](Evidence_F10/playwright-report/index.html), [F11](Evidence_F11/playwright-report/index.html), [F12](Evidence_F12/playwright-report/index.html) | [Hồ sơ ASM09](23130087_NguyenVanAnhHan_ASM09/) | [23130087](https://drive.google.com/drive/folders/1loWdQo5pCQ2PJaQWJB6r1y6DPhC7kFVB) |
| Trần Thị Minh Thư | F13–F15 | [F13](Evidence_F13/playwright-report/index.html), [F14](Evidence_F14/playwright-report/index.html), [F15](Evidence_F15/playwright-report/index.html) | [Hồ sơ ASM09](23130318_TranThiMinhThu_ASM09/) · [Ảnh ngày 03/12](23130318_TranThiMinhThu_ASM09/current-20261203/evidence/) | [23130318](https://drive.google.com/drive/folders/1-b-XnFa8EZYpJGfKlMHSJt81X8iClDi7) |

Các bộ theo chức năng và hồ sơ ASM09 lưu bằng chứng của từng thành viên vào những thời điểm riêng. Mở từng report hoặc log để xem kết quả, cấu hình và ngày chạy tương ứng.

## Báo cáo nhóm lưu từ các lượt trước

| Báo cáo | Phạm vi và thời điểm |
| --- | --- |
| [group08-results.json](group08-results.json) và [group08-junit.xml](group08-junit.xml) | Report lịch sử, JSON bắt đầu ngày 08/11/2026, 4 Skipped. |
| [GroupSuite_Summary.md](GroupSuite_Summary.md) | Bảng tổng hợp lịch sử của lượt ngày 06/11/2026, 460 ca. |

Các bộ kết quả lịch sử thuộc những phạm vi và thời điểm khác nhau. Dùng báo cáo thư mục theo mã lượt mới để nộp kết quả full suite.
