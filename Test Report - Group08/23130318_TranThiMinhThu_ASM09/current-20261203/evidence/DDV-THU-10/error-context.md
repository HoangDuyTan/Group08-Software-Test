# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-10] [DDV_F13_018 mở rộng] F13 – Lỗi mạng báo giá không được kết luận thẻ không có gói phù hợp
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:681:5

# Error details

```
Error: Lỗi kết nối chưa cho phép kết luận thẻ không có gói trả góp phù hợp

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - complementary "Thông tin nhanh" [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - link "Z Fold8 ưu đãi giá sốc" [ref=e7] [cursor=pointer]:
              - /url: https://didongviet.vn/dien-thoai/samsung-galaxy-z-fold8.html
            - link "Cửa hàng" [ref=e9] [cursor=pointer]:
              - /url: /cua-hang-gan-ban
          - generic [ref=e11]:
            - generic [ref=e12]: Mở cửa 8:00 - 21:30
            - link "Tra cứu đơn hàng" [ref=e14] [cursor=pointer]:
              - /url: /order-tracking
      - banner [ref=e16]:
        - generic [ref=e19]:
          - link [ref=e20] [cursor=pointer]:
            - /url: /
            - img "Di Động Việt" [ref=e21]
          - button "Danh mục" [ref=e22] [cursor=pointer]
          - searchbox "Tìm kiếm sản phẩm" [ref=e33]
          - generic [ref=e34]:
            - link "1800.6018 – Gọi đặt hàng ngay" [ref=e35] [cursor=pointer]:
              - /url: tel:18006018
              - generic [ref=e38]: "1800.6018"
            - link "Giỏ hàng" [ref=e39] [cursor=pointer]:
              - /url: /cart
            - button "Đăng nhập" [ref=e46] [cursor=pointer]
      - navigation "Điều hướng đầu trang" [ref=e53]:
        - group [ref=e54]:
          - generic [ref=e56]:
            - group [ref=e57]:
              - link "Điện thoại" [ref=e58] [cursor=pointer]:
                - /url: /dien-thoai.html
            - group [ref=e60]:
              - link "Tablet" [ref=e61] [cursor=pointer]:
                - /url: /may-tinh-bang.html
            - group [ref=e63]:
              - link "Macbook" [ref=e64] [cursor=pointer]:
                - /url: /apple-macbook-imac.html
            - group [ref=e66]:
              - link "Hệ sinh thái Apple" [ref=e67] [cursor=pointer]:
                - /url: https://didongviet.vn/he-sinh-thai-apple.html
            - group [ref=e69]:
              - link "Máy cũ" [ref=e70] [cursor=pointer]:
                - /url: /may-cu-gia-re.html
            - group [ref=e72]:
              - link "Gia dụng Bear" [ref=e73] [cursor=pointer]:
                - /url: https://didongviet.vn/gia-dung-bear.html
            - group [ref=e75]:
              - link "Thiết bị công nghệ" [ref=e76] [cursor=pointer]:
                - /url: /thiet-bi-cong-nghe.html
            - group [ref=e78]:
              - link "Đồng hồ" [ref=e79] [cursor=pointer]:
                - /url: /dong-ho-thong-minh.html
            - group [ref=e81]:
              - link "Âm thanh" [ref=e82] [cursor=pointer]:
                - /url: /thiet-bi-am-thanh.html
            - group [ref=e84]:
              - link "Phụ kiện" [ref=e85] [cursor=pointer]:
                - /url: /phu-kien.html
            - group [ref=e87]:
              - link "Thu cũ đổi mới" [ref=e88] [cursor=pointer]:
                - /url: /trade-in.html
          - button "Xem mục tiếp theo" [ref=e90] [cursor=pointer]
    - main [ref=e93]:
      - generic [ref=e96]:
        - generic [ref=e97]:
          - generic [ref=e98]:
            - button "Quay lại" [ref=e99] [cursor=pointer]
            - generic [ref=e100]: Trả góp qua thẻ tín dụng
          - button "Thay đổi" [ref=e101] [cursor=pointer]
        - region "Sản phẩm" [ref=e102]:
          - generic [ref=e105]:
            - link [ref=e106] [cursor=pointer]:
              - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
              - img "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=e107]
            - generic [ref=e108]:
              - generic [ref=e110]:
                - link "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=e111] [cursor=pointer]:
                  - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                - generic [ref=e112]: Xanh Lá Cây
              - generic [ref=e115]:
                - generic [ref=e116]:
                  - generic [ref=e117]: 4.990.000 đ
                  - generic [ref=e118]: 5.090.000 đ
                - generic [ref=e120]:
                  - generic [ref=e121]: "Số lượng:"
                  - text: "1"
        - region "Phương thức trả góp" [ref=e122]:
          - generic [ref=e124]:
            - generic [ref=e125]:
              - paragraph [ref=e126]: Chọn công ty
              - generic [ref=e127]:
                - button [ref=e129] [cursor=pointer]:
                  - img "Kim Ngân (Trả góp)" [ref=e131]
                - button [ref=e133] [cursor=pointer]:
                  - img "OnePay (Trả góp)" [ref=e135]
                - button [ref=e137] [cursor=pointer]:
                  - img "Payoo (Trả góp)" [ref=e139]
            - generic [ref=e140]:
              - generic [ref=e141]:
                - generic [ref=e142]: "1"
                - generic [ref=e143]: Chọn ngân hàng trả góp
              - generic [ref=e144]:
                - textbox "Tìm tên ngân hàng" [ref=e146]
                - generic [ref=e147]:
                  - button [ref=e148] [cursor=pointer]:
                    - img "Sacombank" [ref=e149]
                  - button [ref=e150] [cursor=pointer]:
                    - img "Maritime Bank (MSB)" [ref=e151]
                  - button [ref=e152] [cursor=pointer]:
                    - img "SHB" [ref=e153]
                  - button [ref=e154] [cursor=pointer]:
                    - img "VPBank" [ref=e155]
                  - button [ref=e156] [cursor=pointer]:
                    - img "VietCapital Bank" [ref=e157]
                  - button [ref=e158] [cursor=pointer]:
                    - img "Mcredit" [ref=e159]
                  - button [ref=e160] [cursor=pointer]:
                    - img "SeABank" [ref=e161]
                  - button [ref=e162] [cursor=pointer]:
                    - img "Shinhan Bank" [ref=e163]
                  - button [ref=e164] [cursor=pointer]:
                    - img "Nam A Bank" [ref=e165]
                  - button [ref=e166] [cursor=pointer]:
                    - img "HSBC" [ref=e167]
                  - button [ref=e168] [cursor=pointer]:
                    - img "TPBank" [ref=e169]
                  - button [ref=e170] [cursor=pointer]:
                    - img "Standard Chartered" [ref=e171]
                - button "Xem thêm" [ref=e172] [cursor=pointer]
            - generic [ref=e175]:
              - generic [ref=e176]:
                - generic [ref=e177]: "2"
                - generic [ref=e178]: Chọn loại thẻ
              - generic [ref=e180]:
                - button "Visa" [active] [ref=e181] [cursor=pointer]:
                  - img "Visa" [ref=e182]
                - button "Mastercard" [ref=e183] [cursor=pointer]:
                  - img "Mastercard" [ref=e184]
                - button "JCB" [ref=e185] [cursor=pointer]:
                  - img "JCB" [ref=e186]
            - generic [ref=e187]:
              - generic [ref=e188]:
                - generic [ref=e189]: "3"
                - generic [ref=e190]: Chọn gói trả góp
              - generic [ref=e191]:
                - paragraph [ref=e192]: Bảng tính tham khảo, hạn mức tuỳ thuộc vào hồ sơ được duyệt.
                - generic [ref=e193]:
                  - generic [ref=e194]: Giá trả góp
                  - generic [ref=e195]: 4.990.000 đ
                - generic [ref=e197]:
                  - generic [ref=e198]:
                    - button "3 tháng" [ref=e199] [cursor=pointer]
                    - button "6 tháng" [ref=e200] [cursor=pointer]
                    - button "9 tháng" [ref=e201] [cursor=pointer]
                    - button "12 tháng" [ref=e202] [cursor=pointer]
                  - table [ref=e204]:
                    - rowgroup [ref=e205]:
                      - row [ref=e206]:
                        - cell "Đối tác trả góp" [ref=e207]
                        - cell [ref=e208]:
                          - img "Logo" [ref=e209]
                      - row [ref=e210]:
                        - cell "Giá mua trả góp" [ref=e211]
                        - cell "4.990.000 đ" [ref=e212]
                      - row [ref=e213]:
                        - cell "Trả mỗi tháng" [ref=e214]
                        - cell "1.697.986 đ" [ref=e215]
                      - row [ref=e216]:
                        - cell "Phí chuyển đổi trả góp" [ref=e217]
                        - cell "103.958 đ" [ref=e218]
                      - row [ref=e219]:
                        - cell "Tổng tiền trả góp" [ref=e220]
                        - cell "5.093.958 đ" [ref=e221]
                      - row [ref=e222]:
                        - cell "Chênh lệch so với giá gốc" [ref=e223]
                        - cell "103.958 đ" [ref=e224]
            - button "Xác nhận trả góp" [ref=e226] [cursor=pointer]
    - contentinfo [ref=e227]:
      - generic [ref=e229]:
        - generic [ref=e231]:
          - paragraph [ref=e232]:
            - button "Về chúng tôi"
          - list [ref=e236]:
            - listitem [ref=e237]:
              - link "Giới thiệu về công ty" [ref=e238] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=e239]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=e240] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=e241]:
              - link "Ưu đãi dành cho giáo dục" [ref=e242] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=e243]:
              - link "Danh sách cửa hàng" [ref=e244] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=e245]:
              - link "Tuyển dụng mới nhất" [ref=e246] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=e247]:
              - link "Hướng dẫn mua hàng online" [ref=e248] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=e249]:
              - link "Hướng dẫn mua hàng trả góp" [ref=e250] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e251]:
              - link "Hướng dẫn thanh toán VNPay" [ref=e252] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=e254]:
          - paragraph [ref=e255]:
            - button "Chính sách"
          - list [ref=e259]:
            - listitem [ref=e260]:
              - link "Chính sách bảo hành" [ref=e261] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=e262]:
              - link "Chính sách bán hàng" [ref=e263] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=e264]:
              - link "Chính sách bảo mật" [ref=e265] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=e266]:
              - link "Chính sách mua hàng trả góp" [ref=e267] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e268]:
              - link "Chính sách hoàn thuế" [ref=e269] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=e270]:
              - link "Chính sách D-Member" [ref=e271] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=e272]:
              - link "Chính sách giao hàng" [ref=e273] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=e274]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=e275] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=e276]:
          - generic [ref=e277]:
            - paragraph [ref=e278]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=e282]:
              - generic [ref=e283]:
                - generic [ref=e284]: Mua ngay
                - generic [ref=e285]:
                  - link "1800.6018" [ref=e286] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=e287]: (07:30 – 21:30)
              - generic [ref=e288]:
                - generic [ref=e289]: Bảo hành tại Di Động Việt
                - generic [ref=e290]:
                  - link "1800.6729" [ref=e291] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=e292]: (08:00 – 21:00)
              - generic [ref=e293]:
                - generic [ref=e294]: Góp ý
                - generic [ref=e295]:
                  - link "1800.6306" [ref=e296] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=e297]: (08:00 – 21:30)
          - generic [ref=e298]:
            - paragraph [ref=e299]:
              - button "Phương thức thanh toán"
            - list [ref=e303]:
              - listitem [ref=e304]:
                - img "Phương thức thanh toán" [ref=e305]
              - listitem [ref=e306]:
                - img "Phương thức thanh toán" [ref=e307]
              - listitem [ref=e308]:
                - img "Phương thức thanh toán" [ref=e309]
              - listitem [ref=e310]:
                - img "Phương thức thanh toán" [ref=e311]
              - listitem [ref=e312]:
                - img "Phương thức thanh toán" [ref=e313]
              - listitem [ref=e314]:
                - img "Phương thức thanh toán" [ref=e315]
              - listitem [ref=e316]:
                - link "Kim Ngân" [ref=e317] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=e318]
        - generic [ref=e319]:
          - generic [ref=e320]:
            - paragraph [ref=e321]:
              - button "Kết nối với Di Động Việt"
            - list [ref=e325]:
              - listitem [ref=e326]:
                - link "Zalo" [ref=e327] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=e328]:
                - link "Facebook" [ref=e329] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=e330]:
                - link "Instagram" [ref=e331] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=e332]:
                - link "YouTube" [ref=e333] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=e334]:
                - link "TikTok" [ref=e335] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=e336]:
            - paragraph [ref=e337]:
              - button "Đối tác của Di Động Việt"
            - list [ref=e341]:
              - listitem [ref=e342]:
                - link "Đối tác" [ref=e343] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=e344]
              - listitem [ref=e345]:
                - link "Đối tác" [ref=e346] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=e347]
          - generic [ref=e348]:
            - paragraph [ref=e349]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=e353]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=e355]
              - list [ref=e356]:
                - listitem [ref=e357]:
                  - link "Tải ứng dụng" [ref=e358] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=e359]
                - listitem [ref=e360]:
                  - link "Tải ứng dụng" [ref=e361] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=e362]
      - generic [ref=e365]:
        - generic [ref=e366]:
          - paragraph [ref=e367]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=e368]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=e369]:
          - listitem [ref=e370]:
            - link "NCSC" [ref=e371] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=e372]
          - listitem [ref=e373]:
            - link "Bộ Công Thương" [ref=e374] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=e375]
          - listitem [ref=e376]:
            - link "DMCA" [ref=e377] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=e378]
    - button "Hỗ trợ" [ref=e381] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=e389]: Thanh toán Trả góp | Di Động Việt
```

# Test source

```ts
  618 |   await expect(f15Quantity(row)).toHaveText('1');
  619 |   await expect(row.getByRole('button', { name: 'Tăng số lượng', exact: true }), 'Sản phẩm kiểm thử phải còn đủ hàng để tăng số lượng').toBeEnabled();
  620 |   const initial = { state: await f15Snapshot(page), totals: await f15Totals(page) };
  621 |   await asmAttach(page, 'DDV-THU-09-initial-online', initial);
  622 |   await page.evaluate(() => {
  623 |     const win = window as unknown as { f15Asm09Messages: string[]; f15Asm09Observer: MutationObserver };
  624 |     win.f15Asm09Messages = [];
  625 |     const collect = () => {
  626 |       for (const el of document.querySelectorAll('[role="alert"], [role="status"], [data-sonner-toast]')) {
  627 |         const text = el.textContent?.trim();
  628 |         if (text && !win.f15Asm09Messages.includes(text)) win.f15Asm09Messages.push(text);
  629 |       }
  630 |     };
  631 |     win.f15Asm09Observer = new MutationObserver(collect);
  632 |     win.f15Asm09Observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  633 |     collect();
  634 |   });
  635 |   let failure: { url: string; method: string; error: string | null } | undefined;
  636 |   let offlineQuantity = 0;
  637 |   let feedback: string[] = [];
  638 |   try {
  639 |     const failedRequest = page.waitForEvent('requestfailed', {
  640 |       predicate: request => request.method() === 'PUT' && new URL(request.url()).pathname === '/api/fe/carts/items/quantity',
  641 |       timeout: 20_000,
  642 |     });
  643 |     await context.setOffline(true);
  644 |     await asmClick(row.getByRole('button', { name: 'Tăng số lượng', exact: true }));
  645 |     const request = await failedRequest;
  646 |     failure = { url: request.url(), method: request.method(), error: request.failure()?.errorText ?? null };
  647 |     // Chờ lỗi mạng thật, sau đó theo dõi việc hoàn tác hoặc thông báo trong 8 giây.
  648 |     await page.waitForTimeout(8_000);
  649 |     offlineQuantity = Number(await f15Quantity(row).innerText());
  650 |     feedback = await page.evaluate(() =>
  651 |       (window as unknown as { f15Asm09Messages: string[] }).f15Asm09Messages.slice());
  652 |     await asmAttach(page, 'DDV-THU-09-failed-write-offline', {
  653 |       failure, offlineQuantity, feedback, state: await f15Snapshot(page), totals: await f15Totals(page),
  654 |     });
  655 |     await context.setOffline(false);
  656 |     await page.waitForTimeout(1_500);
  657 |     await asmAttach(page, 'DDV-THU-09-online-again', { feedback, state: await f15Snapshot(page), totals: await f15Totals(page) });
  658 |     feedback = await page.evaluate(() => {
  659 |       const win = window as unknown as { f15Asm09Messages: string[]; f15Asm09Observer: MutationObserver };
  660 |       win.f15Asm09Observer.disconnect();
  661 |       return win.f15Asm09Messages.slice();
  662 |     });
  663 |     await page.reload({ waitUntil: 'domcontentloaded' });
  664 |     await f15CartReady(page);
  665 |     const persisted = Number(await f15Quantity(f15CartRows(page).first()).innerText());
  666 |     await asmAttach(page, 'DDV-THU-09-server-after-reload', {
  667 |       failure, initial, offlineQuantity, persisted, feedback, state: await f15Snapshot(page), totals: await f15Totals(page),
  668 |     });
  669 |     expect(failure.error, 'Phải thực sự xảy ra mất mạng; không giả dữ liệu phản hồi').toMatch(/INTERNET_DISCONNECTED|OFFLINE/i);
  670 |     const warned = feedback.some(text => /mất (?:mạng|kết nối)|không có kết nối|thất bại|chưa lưu|đang chờ|không thể cập nhật|thử lại|offline|network/i.test(text));
  671 |     expect(offlineQuantity === 1 || persisted === 2 || warned,
  672 |       'Không được hiển thị cập nhật như đã lưu rồi âm thầm mất thay đổi; cần rollback, đồng bộ lại hoặc cảnh báo').toBeTruthy();
  673 |   } finally {
  674 |     await context.setOffline(false);
  675 |     await page.evaluate(() => {
  676 |       (window as unknown as { f15Asm09Observer?: MutationObserver }).f15Asm09Observer?.disconnect();
  677 |     }).catch(() => undefined);
  678 |   }
  679 | });
  680 | 
  681 | test('[DDV-THU-10] [DDV_F13_018 mở rộng] F13 – Lỗi mạng báo giá không được kết luận thẻ không có gói phù hợp', async ({ page, context }) => {
  682 |   await f13Open(page, 'credit');
  683 |   const calculator = '/api/fe/installment/19/loan-calculator';
  684 |   const banks = page.waitForResponse(response => new URL(response.url()).pathname === '/api/fe/installment/19/banks' && response.ok());
  685 |   await asmClick(f13Logo(page, 'OnePay (Trả góp)'));
  686 |   await banks;
  687 |   await asmClick(f13Logo(page, 'Sacombank'));
  688 |   const noPlan = page.getByText('Không có gói trả góp phù hợp cho thẻ này.', { exact: true });
  689 |   const notices: string[] = [];
  690 |   const collectNotices = () => page.locator('[role="alert"], [role="status"], [data-sonner-toast]').allTextContents();
  691 |   let failedMessage = false;
  692 |   try {
  693 |     const failure = page.waitForEvent('requestfailed', { predicate: request => new URL(request.url()).pathname === calculator });
  694 |     await context.setOffline(true);
  695 |     await asmClick(f13Logo(page, 'Visa'));
  696 |     const request = await failure;
  697 |     await expect(page.getByRole('button', { name: /^XÁC NHẬN TRẢ GÓP$/i })).toBeDisabled();
  698 |     // Chờ trạng thái tải kết thúc; thông báo lỗi có thể được sửa thành thông báo mạng.
  699 |     await page.waitForTimeout(1500);
  700 |     failedMessage = await noPlan.isVisible();
  701 |     notices.push(...await collectNotices());
  702 |     const input = request.postDataJSON() as Record<string, unknown>;
  703 |     const requestFailure = request.failure();
  704 |     await asmAttach(page, 'DDV-THU-10-offline-quote', { input, requestFailure, failedMessage, notices, main: await page.locator('main').innerText() });
  705 |     expect(requestFailure?.errorText, 'SETUP: phải quan sát được lỗi mạng thật').toMatch(/INTERNET_DISCONNECTED|OFFLINE/i);
  706 |     await context.setOffline(false);
  707 |     const control = await context.request.post(`${ASM_BASE}${calculator}`, { data: input });
  708 |     const controlBody = await control.json();
  709 |     expect(control.ok(), 'SETUP: cùng báo giá khi có mạng phải thành công').toBe(true);
  710 |     expect(Array.isArray(controlBody.data), 'SETUP: cần dữ liệu các gói thật từ OnePay').toBe(true);
  711 |     expect(controlBody.data.length, 'SETUP: thẻ được kiểm tra phải thực sự có gói trả góp').toBeGreaterThan(0);
  712 |     const recovery = page.waitForResponse(response => new URL(response.url()).pathname === calculator && response.ok());
  713 |     await asmClick(f13Logo(page, 'Visa'));
  714 |     const recovered = await recovery;
  715 |     await expect(f13Table(page)).toBeVisible();
  716 |     await asmAttach(page, 'DDV-THU-10-identical-online-control', { input, control: { status: control.status(), body: controlBody }, recovered: await recovered.json(), failedMessage, notices });
  717 |     // Cùng loại thẻ bấm lại khôi phục được: đây là lỗi thông báo sai, không phải lỗi không retry.
> 718 |     expect(failedMessage, 'Lỗi kết nối chưa cho phép kết luận thẻ không có gói trả góp phù hợp').toBe(false);
      |                                                                                                  ^ Error: Lỗi kết nối chưa cho phép kết luận thẻ không có gói trả góp phù hợp
  719 |   } finally {
  720 |     await context.setOffline(false);
  721 |   }
  722 | });
  723 | 
```