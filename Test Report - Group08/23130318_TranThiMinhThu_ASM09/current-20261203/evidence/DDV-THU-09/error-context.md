# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-09] F15 – Cập nhật số lượng thất bại phải có hoàn tác, phản hồi hoặc lưu lại sau nối mạng
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:612:5

# Error details

```
Error: Không được hiển thị cập nhật như đã lưu rồi âm thầm mất thay đổi; cần rollback, đồng bộ lại hoặc cảnh báo

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e2]:
    - generic [ref=f1e3]:
      - complementary "Thông tin nhanh" [ref=f1e4]:
        - generic [ref=f1e5]:
          - generic [ref=f1e6]:
            - link "Z Fold8 ưu đãi giá sốc" [ref=f1e7] [cursor=pointer]:
              - /url: https://didongviet.vn/dien-thoai/samsung-galaxy-z-fold8.html
            - link "Cửa hàng" [ref=f1e9] [cursor=pointer]:
              - /url: /cua-hang-gan-ban
          - generic [ref=f1e11]:
            - generic [ref=f1e12]: Mở cửa 8:00 - 21:30
            - link "Tra cứu đơn hàng" [ref=f1e14] [cursor=pointer]:
              - /url: /order-tracking
      - banner [ref=f1e16]:
        - generic [ref=f1e19]:
          - link [ref=f1e20] [cursor=pointer]:
            - /url: /
            - img "Di Động Việt" [ref=f1e21]
          - button "Danh mục" [ref=f1e22] [cursor=pointer]
          - searchbox "Tìm kiếm sản phẩm" [ref=f1e33]
          - generic [ref=f1e34]:
            - link "1800.6018 – Gọi đặt hàng ngay" [ref=f1e35] [cursor=pointer]:
              - /url: tel:18006018
              - generic [ref=f1e38]: "1800.6018"
            - link "Giỏ hàng" [ref=f1e39] [cursor=pointer]:
              - /url: /cart
              - generic [ref=f1e40]: "1"
            - button "Đăng nhập" [ref=f1e47] [cursor=pointer]
      - navigation "Điều hướng đầu trang" [ref=f1e54]:
        - group [ref=f1e55]:
          - generic [ref=f1e57]:
            - group [ref=f1e58]:
              - link "Điện thoại" [ref=f1e59] [cursor=pointer]:
                - /url: /dien-thoai.html
            - group [ref=f1e61]:
              - link "Tablet" [ref=f1e62] [cursor=pointer]:
                - /url: /may-tinh-bang.html
            - group [ref=f1e64]:
              - link "Macbook" [ref=f1e65] [cursor=pointer]:
                - /url: /apple-macbook-imac.html
            - group [ref=f1e67]:
              - link "Hệ sinh thái Apple" [ref=f1e68] [cursor=pointer]:
                - /url: https://didongviet.vn/he-sinh-thai-apple.html
            - group [ref=f1e70]:
              - link "Máy cũ" [ref=f1e71] [cursor=pointer]:
                - /url: /may-cu-gia-re.html
            - group [ref=f1e73]:
              - link "Gia dụng Bear" [ref=f1e74] [cursor=pointer]:
                - /url: https://didongviet.vn/gia-dung-bear.html
            - group [ref=f1e76]:
              - link "Thiết bị công nghệ" [ref=f1e77] [cursor=pointer]:
                - /url: /thiet-bi-cong-nghe.html
            - group [ref=f1e79]:
              - link "Đồng hồ" [ref=f1e80] [cursor=pointer]:
                - /url: /dong-ho-thong-minh.html
            - group [ref=f1e82]:
              - link "Âm thanh" [ref=f1e83] [cursor=pointer]:
                - /url: /thiet-bi-am-thanh.html
            - group [ref=f1e85]:
              - link "Phụ kiện" [ref=f1e86] [cursor=pointer]:
                - /url: /phu-kien.html
            - group [ref=f1e88]:
              - link "Thu cũ đổi mới" [ref=f1e89] [cursor=pointer]:
                - /url: /trade-in.html
          - button "Xem mục tiếp theo" [ref=f1e91] [cursor=pointer]
    - main [ref=f1e94]:
      - generic [ref=f1e96]:
        - generic [ref=f1e97]:
          - generic [ref=f1e99]:
            - button "Quay lại" [ref=f1e100] [cursor=pointer]
            - heading "Giỏ hàng của bạn" [level=1]
          - generic [ref=f1e101]:
            - generic [ref=f1e103]:
              - generic [ref=f1e104] [cursor=pointer]:
                - checkbox "Chọn tất cả (1)" [checked] [ref=f1e105]
                - generic [ref=f1e109]: Chọn tất cả (1)
              - button "Xoá tất cả" [ref=f1e111] [cursor=pointer]
            - generic [ref=f1e117]:
              - checkbox [checked] [ref=f1e120]
              - link [ref=f1e124] [cursor=pointer]:
                - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                - img "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=f1e125]
              - generic [ref=f1e126]:
                - generic [ref=f1e127]:
                  - generic [ref=f1e128]:
                    - link "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=f1e129] [cursor=pointer]:
                      - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                    - button "Xanh Lá Cây" [ref=f1e132] [cursor=pointer]
                  - button "Xóa sản phẩm" [ref=f1e137] [cursor=pointer]
                - generic [ref=f1e141]:
                  - generic [ref=f1e142]:
                    - generic [ref=f1e143]: 4.990.000 đ
                    - generic [ref=f1e144]: 5.090.000 đ
                  - generic [ref=f1e146]:
                    - button "Giảm số lượng" [ref=f1e147] [cursor=pointer]: −
                    - generic [ref=f1e148]: "1"
                    - button "Tăng số lượng" [ref=f1e149] [cursor=pointer]: +
        - generic [ref=f1e152]:
          - button "Xem quà tặng" [ref=f1e153] [cursor=pointer]:
            - generic [ref=f1e159]: 0 Quà tặng
          - generic [ref=f1e160]:
            - generic [ref=f1e161]:
              - generic [ref=f1e162]: 4.990.000 đ
              - generic [ref=f1e163]:
                - generic [ref=f1e164]: Tiết kiệm
                - generic [ref=f1e165]: 100.000 đ
            - button "Trả góp 0%" [ref=f1e166] [cursor=pointer]
            - button "MUA NGAY (1)" [ref=f1e167] [cursor=pointer]
    - contentinfo [ref=f1e168]:
      - generic [ref=f1e170]:
        - generic [ref=f1e172]:
          - paragraph [ref=f1e173]:
            - button "Về chúng tôi"
          - list [ref=f1e177]:
            - listitem [ref=f1e178]:
              - link "Giới thiệu về công ty" [ref=f1e179] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=f1e180]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=f1e181] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=f1e182]:
              - link "Ưu đãi dành cho giáo dục" [ref=f1e183] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=f1e184]:
              - link "Danh sách cửa hàng" [ref=f1e185] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=f1e186]:
              - link "Tuyển dụng mới nhất" [ref=f1e187] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=f1e188]:
              - link "Hướng dẫn mua hàng online" [ref=f1e189] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=f1e190]:
              - link "Hướng dẫn mua hàng trả góp" [ref=f1e191] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=f1e192]:
              - link "Hướng dẫn thanh toán VNPay" [ref=f1e193] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=f1e195]:
          - paragraph [ref=f1e196]:
            - button "Chính sách"
          - list [ref=f1e200]:
            - listitem [ref=f1e201]:
              - link "Chính sách bảo hành" [ref=f1e202] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=f1e203]:
              - link "Chính sách bán hàng" [ref=f1e204] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=f1e205]:
              - link "Chính sách bảo mật" [ref=f1e206] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=f1e207]:
              - link "Chính sách mua hàng trả góp" [ref=f1e208] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=f1e209]:
              - link "Chính sách hoàn thuế" [ref=f1e210] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=f1e211]:
              - link "Chính sách D-Member" [ref=f1e212] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=f1e213]:
              - link "Chính sách giao hàng" [ref=f1e214] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=f1e215]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=f1e216] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=f1e217]:
          - generic [ref=f1e218]:
            - paragraph [ref=f1e219]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=f1e223]:
              - generic [ref=f1e224]:
                - generic [ref=f1e225]: Mua ngay
                - generic [ref=f1e226]:
                  - link "1800.6018" [ref=f1e227] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=f1e228]: (07:30 – 21:30)
              - generic [ref=f1e229]:
                - generic [ref=f1e230]: Bảo hành tại Di Động Việt
                - generic [ref=f1e231]:
                  - link "1800.6729" [ref=f1e232] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=f1e233]: (08:00 – 21:00)
              - generic [ref=f1e234]:
                - generic [ref=f1e235]: Góp ý
                - generic [ref=f1e236]:
                  - link "1800.6306" [ref=f1e237] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=f1e238]: (08:00 – 21:30)
          - generic [ref=f1e239]:
            - paragraph [ref=f1e240]:
              - button "Phương thức thanh toán"
            - list [ref=f1e244]:
              - listitem [ref=f1e245]:
                - img "Phương thức thanh toán" [ref=f1e246]
              - listitem [ref=f1e247]:
                - img "Phương thức thanh toán" [ref=f1e248]
              - listitem [ref=f1e249]:
                - img "Phương thức thanh toán" [ref=f1e250]
              - listitem [ref=f1e251]:
                - img "Phương thức thanh toán" [ref=f1e252]
              - listitem [ref=f1e253]:
                - img "Phương thức thanh toán" [ref=f1e254]
              - listitem [ref=f1e255]:
                - img "Phương thức thanh toán" [ref=f1e256]
              - listitem [ref=f1e257]:
                - link "Kim Ngân" [ref=f1e258] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=f1e259]
        - generic [ref=f1e260]:
          - generic [ref=f1e261]:
            - paragraph [ref=f1e262]:
              - button "Kết nối với Di Động Việt"
            - list [ref=f1e266]:
              - listitem [ref=f1e267]:
                - link "Zalo" [ref=f1e268] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=f1e269]:
                - link "Facebook" [ref=f1e270] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=f1e271]:
                - link "Instagram" [ref=f1e272] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=f1e273]:
                - link "YouTube" [ref=f1e274] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=f1e275]:
                - link "TikTok" [ref=f1e276] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=f1e277]:
            - paragraph [ref=f1e278]:
              - button "Đối tác của Di Động Việt"
            - list [ref=f1e282]:
              - listitem [ref=f1e283]:
                - link "Đối tác" [ref=f1e284] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=f1e285]
              - listitem [ref=f1e286]:
                - link "Đối tác" [ref=f1e287] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=f1e288]
          - generic [ref=f1e289]:
            - paragraph [ref=f1e290]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=f1e294]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=f1e296]
              - list [ref=f1e297]:
                - listitem [ref=f1e298]:
                  - link "Tải ứng dụng" [ref=f1e299] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=f1e300]
                - listitem [ref=f1e301]:
                  - link "Tải ứng dụng" [ref=f1e302] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=f1e303]
      - generic [ref=f1e306]:
        - generic [ref=f1e307]:
          - paragraph [ref=f1e308]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=f1e309]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=f1e310]:
          - listitem [ref=f1e311]:
            - link "NCSC" [ref=f1e312] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=f1e313]
          - listitem [ref=f1e314]:
            - link "Bộ Công Thương" [ref=f1e315] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=f1e316]
          - listitem [ref=f1e317]:
            - link "DMCA" [ref=f1e318] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=f1e319]
    - button "Hỗ trợ" [ref=f1e322] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=f1e330]
```

# Test source

```ts
  572 |     if (buyEnabledWhilePending) {
  573 |       await asmClick(f15CartBuy(page));
  574 |       await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  575 |     }
  576 |     release();
  577 |     await responseDelivered;
  578 |     if (!buyEnabledWhilePending) {
  579 |       await expect(f15CartBuy(page)).toBeEnabled();
  580 |       await asmClick(f15CartBuy(page));
  581 |       await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  582 |     }
  583 |     await page.unroute(quantityUrl);
  584 |     await expect(f15CheckoutOrder(page)).toBeVisible();
  585 |     await page.waitForTimeout(2_000);
  586 |     const checkout = { order: await f15CheckoutOrder(page).innerText(), totals: await f15Totals(page) };
  587 |     await asmAttach(page, 'DDV-THU-08-stale-checkout', { mutation, pendingCart, checkout });
  588 |     await page.reload({ waitUntil: 'domcontentloaded' });
  589 |     await expect(f15CheckoutOrder(page)).toBeVisible();
  590 |     const reloaded = { order: await f15CheckoutOrder(page).innerText(), totals: await f15Totals(page) };
  591 |     await asmAttach(page, 'DDV-THU-08-checkout-after-reload', reloaded);
  592 |     // Đối chứng máy chủ đã lưu x2; vào lại checkout từ giỏ khôi phục giá đúng.
  593 |     await page.goto(`${ASM_BASE}/cart`, { waitUntil: 'domcontentloaded' });
  594 |     await f15CartReady(page);
  595 |     await expect(f15Quantity(f15CartRows(page).first())).toHaveText('2');
  596 |     const savedCart = await f15Totals(page);
  597 |     expect(savedCart.total).toBe(pendingCart.totals.total);
  598 |     await asmClick(f15CartBuy(page));
  599 |     await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  600 |     await expect(f15CheckoutOrder(page)).toContainText('Số lượng: 2');
  601 |     await expect.poll(async () => (await f15Totals(page)).total).toBe(savedCart.total);
  602 |     await asmAttach(page, 'DDV-THU-08-reentry-control', { savedCart, order: await f15CheckoutOrder(page).innerText(), totals: await f15Totals(page) });
  603 |     expect.soft(checkout.order, 'Chuyển giỏ x2 sang checkout phải giữ số lượng 2').toContain('Số lượng: 2');
  604 |     expect.soft(checkout.totals.total, 'Checkout phải giữ tổng giá khuyến mãi của giỏ x2').toBe(pendingCart.totals.total);
  605 |     expect(reloaded.totals.total, 'Tải lại checkout phải đồng bộ với giỏ đã cập nhật thành công').toBe(savedCart.total);
  606 |   } finally {
  607 |     release();
  608 |     await page.unroute(quantityUrl);
  609 |   }
  610 | });
  611 | 
  612 | test('[DDV-THU-09] F15 – Cập nhật số lượng thất bại phải có hoàn tác, phản hồi hoặc lưu lại sau nối mạng', async ({ page, context }) => {
  613 |   test.setTimeout(120_000);
  614 |   await asmOpenProduct(page, f15A07);
  615 |   await f15Add(page);
  616 |   await f15OpenCart(page);
  617 |   const row = f15CartRows(page).first();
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
> 672 |       'Không được hiển thị cập nhật như đã lưu rồi âm thầm mất thay đổi; cần rollback, đồng bộ lại hoặc cảnh báo').toBeTruthy();
      |                                                                                                                    ^ Error: Không được hiển thị cập nhật như đã lưu rồi âm thầm mất thay đổi; cần rollback, đồng bộ lại hoặc cảnh báo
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
  718 |     expect(failedMessage, 'Lỗi kết nối chưa cho phép kết luận thẻ không có gói trả góp phù hợp').toBe(false);
  719 |   } finally {
  720 |     await context.setOffline(false);
  721 |   }
  722 | });
  723 | 
```