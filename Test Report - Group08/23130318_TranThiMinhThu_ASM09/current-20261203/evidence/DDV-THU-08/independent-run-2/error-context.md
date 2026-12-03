# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-08] [DDV_F15_028 mở rộng] F15 – Checkout giữ đúng số lượng và giá khi cập nhật giỏ đang chờ
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:538:5

# Error details

```
Error: Chuyển giỏ x2 sang checkout phải giữ số lượng 2

expect(received).toContain(expected) // indexOf

Expected substring: "Số lượng: 2"
Received string:    "Samsung Galaxy A07 5G 128GB Chính Hãng
Xanh Lá Cây
4.990.000 đ
5.090.000 đ
Số lượng: 1"
```

```
Error: Checkout phải giữ tổng giá khuyến mãi của giỏ x2

expect(received).toBe(expected) // Object.is equality

Expected: 9980000
Received: 4990000
```

```
Error: Tải lại checkout phải đồng bộ với giỏ đã cập nhật thành công

expect(received).toBe(expected) // Object.is equality

Expected: 9980000
Received: 4990000
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - complementary "Thông tin nhanh" [ref=f2e4]:
        - generic [ref=f2e5]:
          - generic [ref=f2e6]:
            - link "Z Fold8 ưu đãi giá sốc" [ref=f2e7] [cursor=pointer]:
              - /url: https://didongviet.vn/dien-thoai/samsung-galaxy-z-fold8.html
            - link "Cửa hàng" [ref=f2e9] [cursor=pointer]:
              - /url: /cua-hang-gan-ban
          - generic [ref=f2e11]:
            - generic [ref=f2e12]: Mở cửa 8:00 - 21:30
            - link "Tra cứu đơn hàng" [ref=f2e14] [cursor=pointer]:
              - /url: /order-tracking
      - banner [ref=f2e16]:
        - generic [ref=f2e19]:
          - link [ref=f2e20] [cursor=pointer]:
            - /url: /
            - img "Di Động Việt" [ref=f2e21]
          - button "Danh mục" [ref=f2e22] [cursor=pointer]
          - searchbox "Tìm kiếm sản phẩm" [ref=f2e33]
          - generic [ref=f2e34]:
            - link "1800.6018 – Gọi đặt hàng ngay" [ref=f2e35] [cursor=pointer]:
              - /url: tel:18006018
              - generic [ref=f2e38]: "1800.6018"
            - link "Giỏ hàng" [ref=f2e39] [cursor=pointer]:
              - /url: /cart
              - generic [ref=f2e40]: "1"
            - button "Đăng nhập" [ref=f2e47] [cursor=pointer]
      - navigation "Điều hướng đầu trang" [ref=f2e54]:
        - group [ref=f2e55]:
          - generic [ref=f2e57]:
            - group [ref=f2e58]:
              - link "Điện thoại" [ref=f2e59] [cursor=pointer]:
                - /url: /dien-thoai.html
            - group [ref=f2e61]:
              - link "Tablet" [ref=f2e62] [cursor=pointer]:
                - /url: /may-tinh-bang.html
            - group [ref=f2e64]:
              - link "Macbook" [ref=f2e65] [cursor=pointer]:
                - /url: /apple-macbook-imac.html
            - group [ref=f2e67]:
              - link "Hệ sinh thái Apple" [ref=f2e68] [cursor=pointer]:
                - /url: https://didongviet.vn/he-sinh-thai-apple.html
            - group [ref=f2e70]:
              - link "Máy cũ" [ref=f2e71] [cursor=pointer]:
                - /url: /may-cu-gia-re.html
            - group [ref=f2e73]:
              - link "Gia dụng Bear" [ref=f2e74] [cursor=pointer]:
                - /url: https://didongviet.vn/gia-dung-bear.html
            - group [ref=f2e76]:
              - link "Thiết bị công nghệ" [ref=f2e77] [cursor=pointer]:
                - /url: /thiet-bi-cong-nghe.html
            - group [ref=f2e79]:
              - link "Đồng hồ" [ref=f2e80] [cursor=pointer]:
                - /url: /dong-ho-thong-minh.html
            - group [ref=f2e82]:
              - link "Âm thanh" [ref=f2e83] [cursor=pointer]:
                - /url: /thiet-bi-am-thanh.html
            - group [ref=f2e85]:
              - link "Phụ kiện" [ref=f2e86] [cursor=pointer]:
                - /url: /phu-kien.html
            - group [ref=f2e88]:
              - link "Thu cũ đổi mới" [ref=f2e89] [cursor=pointer]:
                - /url: /trade-in.html
          - button "Xem mục tiếp theo" [ref=f2e91] [cursor=pointer]
    - main [ref=f2e94]:
      - generic [ref=f2e96]:
        - generic [ref=f2e97]:
          - generic [ref=f2e99]:
            - button "Quay lại" [ref=f2e100] [cursor=pointer]
            - heading "Thanh toán" [level=1]
          - generic [ref=f2e101]:
            - region "Sản phẩm trong đơn hàng" [ref=f2e102]:
              - generic [ref=f2e105]:
                - link [ref=f2e106] [cursor=pointer]:
                  - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                  - img "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=f2e107]
                - generic [ref=f2e108]:
                  - generic [ref=f2e110]:
                    - link "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=f2e111] [cursor=pointer]:
                      - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                    - generic [ref=f2e112]: Xanh Lá Cây
                  - generic [ref=f2e115]:
                    - generic [ref=f2e116]:
                      - generic [ref=f2e117]: 4.990.000 đ
                      - generic [ref=f2e118]: 5.090.000 đ
                    - generic [ref=f2e120]:
                      - generic [ref=f2e121]: "Số lượng:"
                      - text: "2"
            - region "Thông tin giao hàng" [ref=f2e122]:
              - button "Chỉnh sửa địa chỉ nhận hàng" [ref=f2e123] [cursor=pointer]:
                - generic [ref=f2e128]:
                  - paragraph [ref=f2e129]: Địa chỉ nhận hàng
                  - paragraph [ref=f2e130]: Vui lòng thêm địa chỉ nhận hàng
            - region "Hoá đơn công ty" [ref=f2e133]:
              - generic [ref=f2e135]:
                - generic [ref=f2e136]: Xuất hoá đơn công ty?
                - switch [ref=f2e140] [cursor=pointer]
            - region "Phương thức thanh toán" [ref=f2e142]:
              - generic [ref=f2e143]:
                - generic [ref=f2e144]: Thông tin thanh toán
                - button "Thay đổi phương thức thanh toán" [ref=f2e149] [cursor=pointer]:
                  - generic [ref=f2e150]:
                    - img "Chuyển khoản ngân hàng" [ref=f2e151]
                    - generic [ref=f2e152]: Chuyển khoản ngân hàng
                  - generic [ref=f2e154]: Thay đổi
            - region "Thông tin đơn hàng" [ref=f2e157]:
              - generic [ref=f2e158]:
                - button "Chọn mã ưu đãi" [ref=f2e159] [cursor=pointer]
                - generic [ref=f2e166]:
                  - paragraph [ref=f2e167]: Thông tin đơn hàng
                  - generic [ref=f2e168]:
                    - generic [ref=f2e169]:
                      - generic [ref=f2e170]: Tạm tính
                      - generic [ref=f2e171]: 9.980.000 đ
                    - generic [ref=f2e172]:
                      - generic [ref=f2e173]: Phí vận chuyển
                      - generic [ref=f2e174]: Miễn phí
                    - generic [ref=f2e175]:
                      - generic [ref=f2e176]: Tổng tiền
                      - generic [ref=f2e177]: 9.980.000 đ
            - paragraph [ref=f2e178]:
              - text: Bằng việc tiến hành đặt mua hàng, bạn đồng ý với
              - link "Điều khoản sử dụng" [ref=f2e179] [cursor=pointer]:
                - /url: /chinh-sach-su-dung.html
              - text: và
              - link "Chính sách xử lý dữ liệu cá nhân" [ref=f2e180] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
              - text: của Di Động Việt.
        - generic [ref=f2e183]:
          - button "Xem quà tặng" [ref=f2e184] [cursor=pointer]:
            - generic [ref=f2e190]: 0 Quà tặng
          - generic [ref=f2e191]:
            - generic [ref=f2e192]:
              - generic [ref=f2e193]: 9.980.000 đ
              - generic [ref=f2e194]:
                - generic [ref=f2e195]: Tiết kiệm
                - generic [ref=f2e196]: 200.000 đ
            - button "ĐẶT HÀNG (1)" [ref=f2e197] [cursor=pointer]
    - contentinfo [ref=f2e198]:
      - generic [ref=f2e200]:
        - generic [ref=f2e202]:
          - paragraph [ref=f2e203]:
            - button "Về chúng tôi"
          - list [ref=f2e207]:
            - listitem [ref=f2e208]:
              - link "Giới thiệu về công ty" [ref=f2e209] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=f2e210]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=f2e211] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=f2e212]:
              - link "Ưu đãi dành cho giáo dục" [ref=f2e213] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=f2e214]:
              - link "Danh sách cửa hàng" [ref=f2e215] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=f2e216]:
              - link "Tuyển dụng mới nhất" [ref=f2e217] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=f2e218]:
              - link "Hướng dẫn mua hàng online" [ref=f2e219] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=f2e220]:
              - link "Hướng dẫn mua hàng trả góp" [ref=f2e221] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=f2e222]:
              - link "Hướng dẫn thanh toán VNPay" [ref=f2e223] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=f2e225]:
          - paragraph [ref=f2e226]:
            - button "Chính sách"
          - list [ref=f2e230]:
            - listitem [ref=f2e231]:
              - link "Chính sách bảo hành" [ref=f2e232] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=f2e233]:
              - link "Chính sách bán hàng" [ref=f2e234] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=f2e235]:
              - link "Chính sách bảo mật" [ref=f2e236] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=f2e237]:
              - link "Chính sách mua hàng trả góp" [ref=f2e238] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=f2e239]:
              - link "Chính sách hoàn thuế" [ref=f2e240] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=f2e241]:
              - link "Chính sách D-Member" [ref=f2e242] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=f2e243]:
              - link "Chính sách giao hàng" [ref=f2e244] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=f2e245]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=f2e246] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=f2e247]:
          - generic [ref=f2e248]:
            - paragraph [ref=f2e249]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=f2e253]:
              - generic [ref=f2e254]:
                - generic [ref=f2e255]: Mua ngay
                - generic [ref=f2e256]:
                  - link "1800.6018" [ref=f2e257] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=f2e258]: (07:30 – 21:30)
              - generic [ref=f2e259]:
                - generic [ref=f2e260]: Bảo hành tại Di Động Việt
                - generic [ref=f2e261]:
                  - link "1800.6729" [ref=f2e262] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=f2e263]: (08:00 – 21:00)
              - generic [ref=f2e264]:
                - generic [ref=f2e265]: Góp ý
                - generic [ref=f2e266]:
                  - link "1800.6306" [ref=f2e267] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=f2e268]: (08:00 – 21:30)
          - generic [ref=f2e269]:
            - paragraph [ref=f2e270]:
              - button "Phương thức thanh toán"
            - list [ref=f2e274]:
              - listitem [ref=f2e275]:
                - img "Phương thức thanh toán" [ref=f2e276]
              - listitem [ref=f2e277]:
                - img "Phương thức thanh toán" [ref=f2e278]
              - listitem [ref=f2e279]:
                - img "Phương thức thanh toán" [ref=f2e280]
              - listitem [ref=f2e281]:
                - img "Phương thức thanh toán" [ref=f2e282]
              - listitem [ref=f2e283]:
                - img "Phương thức thanh toán" [ref=f2e284]
              - listitem [ref=f2e285]:
                - img "Phương thức thanh toán" [ref=f2e286]
              - listitem [ref=f2e287]:
                - link "Kim Ngân" [ref=f2e288] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=f2e289]
        - generic [ref=f2e290]:
          - generic [ref=f2e291]:
            - paragraph [ref=f2e292]:
              - button "Kết nối với Di Động Việt"
            - list [ref=f2e296]:
              - listitem [ref=f2e297]:
                - link "Zalo" [ref=f2e298] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=f2e299]:
                - link "Facebook" [ref=f2e300] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=f2e301]:
                - link "Instagram" [ref=f2e302] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=f2e303]:
                - link "YouTube" [ref=f2e304] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=f2e305]:
                - link "TikTok" [ref=f2e306] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=f2e307]:
            - paragraph [ref=f2e308]:
              - button "Đối tác của Di Động Việt"
            - list [ref=f2e312]:
              - listitem [ref=f2e313]:
                - link "Đối tác" [ref=f2e314] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=f2e315]
              - listitem [ref=f2e316]:
                - link "Đối tác" [ref=f2e317] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=f2e318]
          - generic [ref=f2e319]:
            - paragraph [ref=f2e320]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=f2e324]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=f2e326]
              - list [ref=f2e327]:
                - listitem [ref=f2e328]:
                  - link "Tải ứng dụng" [ref=f2e329] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=f2e330]
                - listitem [ref=f2e331]:
                  - link "Tải ứng dụng" [ref=f2e332] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=f2e333]
      - generic [ref=f2e336]:
        - generic [ref=f2e337]:
          - paragraph [ref=f2e338]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=f2e339]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=f2e340]:
          - listitem [ref=f2e341]:
            - link "NCSC" [ref=f2e342] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=f2e343]
          - listitem [ref=f2e344]:
            - link "Bộ Công Thương" [ref=f2e345] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=f2e346]
          - listitem [ref=f2e347]:
            - link "DMCA" [ref=f2e348] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=f2e349]
    - generic [ref=f2e351]:
      - status [ref=f2e352]:
        - button "Ngoài giờ trực rồi, cứ để lại lời nhắn nha!" [ref=f2e354] [cursor=pointer]
        - button "Ẩn gợi ý" [ref=f2e355] [cursor=pointer]
      - button "Hỗ trợ" [ref=f2e359] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=f2e367]: Thanh toán | Di Động Việt
```

# Test source

```ts
  505 |   await f15OpenCart(page);
  506 |   await asmClick(f15CartBuy(page));
  507 |   await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  508 |   await expect(page.locator('#payment-change-btn')).toContainText('Chuyển khoản ngân hàng');
  509 |   await asmClick(page.locator('#payment-change-btn'));
  510 |   const dialog = paymentDialog(page);
  511 |   await expect(dialog).toBeVisible();
  512 |   const focusRecords: { step: string; tag: string | null; id: string | null; text: string; inside: boolean }[] = [];
  513 |   async function record(step: string) {
  514 |     focusRecords.push(await dialog.evaluate((element, label) => ({
  515 |       step: label,
  516 |       tag: document.activeElement?.tagName ?? null,
  517 |       id: document.activeElement?.id ?? null,
  518 |       text: document.activeElement?.textContent?.trim() ?? '',
  519 |       inside: element.contains(document.activeElement),
  520 |     }), step));
  521 |   }
  522 |   await record('opened');
  523 |   for (let index = 1; index <= 5; index++) {
  524 |     await page.keyboard.press('Tab');
  525 |     await record(`Tab ${index}`);
  526 |   }
  527 |   await asmAttach(page, 'DDV-THU-07-focus-before-escape', { focusRecords });
  528 |   // Chỉ di chuyển focus; không kích hoạt bất kỳ nút nào phía sau panel.
  529 |   await page.keyboard.press('Escape');
  530 |   // Escape có hiệu ứng đóng; không dùng isVisible tức thời để kết luận không đóng.
  531 |   await expect(dialog).toBeHidden();
  532 |   await asmAttach(page, 'DDV-THU-07-after-escape', { focusRecords, dialogClosed: true });
  533 |   expect.soft(focusRecords[0].inside, 'Mở panel thanh toán phải chuyển focus vào panel').toBe(true);
  534 |   expect.soft(focusRecords.every(record => record.inside), 'Tab không được đi tới nội dung nền khi panel đang mở').toBe(true);
  535 |   await expect(page.locator('#payment-change-btn'), 'Đóng panel cần trả focus về nút mở').toBeFocused();
  536 | });
  537 | 
  538 | test('[DDV-THU-08] [DDV_F15_028 mở rộng] F15 – Checkout giữ đúng số lượng và giá khi cập nhật giỏ đang chờ', async ({ page }) => {
  539 |   await asmOpenProduct(page, f15A07);
  540 |   await f15Add(page);
  541 |   await f15OpenCart(page);
  542 |   const row = f15CartRows(page).first();
  543 |   await expect(f15Quantity(row)).toHaveText('1');
  544 |   const initial = await f15Totals(page);
  545 |   // Giữ phản hồi thật để tái hiện mạng chậm; không sửa payload hoặc nội dung phản hồi.
  546 |   const quantityUrl = '**/api/fe/carts/items/quantity';
  547 |   let release!: () => void;
  548 |   const held = new Promise<void>(resolve => { release = resolve; });
  549 |   let received!: () => void;
  550 |   const responseReceived = new Promise<void>(resolve => { received = resolve; });
  551 |   let finished!: () => void;
  552 |   const responseDelivered = new Promise<void>(resolve => { finished = resolve; });
  553 |   let mutation: { status: number; body: unknown; input: unknown } | undefined;
  554 |   await page.route(quantityUrl, async route => {
  555 |     try {
  556 |       const response = await route.fetch();
  557 |       mutation = { status: response.status(), body: await response.json(), input: route.request().postDataJSON() };
  558 |       received();
  559 |       await held;
  560 |       await route.fulfill({ response });
  561 |     } finally { received(); finished(); }
  562 |   });
  563 |   try {
  564 |     await asmClick(row.getByRole('button', { name: 'Tăng số lượng', exact: true }));
  565 |     await responseReceived;
  566 |     expect(mutation?.status, 'SETUP: cập nhật số lượng thật phải trả HTTP thành công').toBe(200);
  567 |     await expect(f15Quantity(row)).toHaveText('2');
  568 |     const pendingCart = { state: await f15Snapshot(page), totals: await f15Totals(page) };
  569 |     expect(pendingCart.totals.total).toBe(initial.total * 2);
  570 |     const buyEnabledWhilePending = await f15CartBuy(page).isEnabled();
  571 |     await asmAttach(page, 'DDV-THU-08-cart-update-pending', { initial, mutation, pendingCart, buyEnabledWhilePending });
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
> 605 |     expect(reloaded.totals.total, 'Tải lại checkout phải đồng bộ với giỏ đã cập nhật thành công').toBe(savedCart.total);
      |                                                                                                   ^ Error: Tải lại checkout phải đồng bộ với giỏ đã cập nhật thành công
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
```