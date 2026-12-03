# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-06] F14 – COD tuân theo chính sách đơn từ 40 triệu
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:409:5

# Error details

```
Error: Trang thanh toán không được cho lưu COD nếu chính sách yêu cầu đơn hàng phải thanh toán trước

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
      - generic [ref=e95]:
        - generic [ref=e96]:
          - generic [ref=e98]:
            - button "Quay lại" [ref=e99] [cursor=pointer]
            - heading "Thanh toán" [level=1]
          - generic [ref=e100]:
            - region "Sản phẩm trong đơn hàng" [ref=e101]:
              - generic [ref=e104]:
                - link [ref=e105] [cursor=pointer]:
                  - /url: /dien-thoai/iphone-18-pro-max.html?sku=CMH835iP1105-2
                  - img "iPhone 18 Pro Max 256GB Chính Hãng" [ref=e106]
                - generic [ref=e107]:
                  - generic [ref=e109]:
                    - link "iPhone 18 Pro Max 256GB Chính Hãng" [ref=e110] [cursor=pointer]:
                      - /url: /dien-thoai/iphone-18-pro-max.html?sku=CMH835iP1105-2
                    - generic [ref=e111]: Đen
                  - generic [ref=e114]:
                    - generic [ref=e115]:
                      - generic [ref=e116]: 40.790.000 đ
                      - generic [ref=e117]: 41.990.000 đ
                    - generic [ref=e119]:
                      - generic [ref=e120]: "Số lượng:"
                      - text: "1"
            - region "Thông tin giao hàng" [ref=e121]:
              - button "Chỉnh sửa địa chỉ nhận hàng" [ref=e122] [cursor=pointer]:
                - generic [ref=e127]:
                  - paragraph [ref=e128]: Địa chỉ nhận hàng
                  - paragraph [ref=e129]: Vui lòng thêm địa chỉ nhận hàng
            - region "Hoá đơn công ty" [ref=e132]:
              - generic [ref=e134]:
                - generic [ref=e135]: Xuất hoá đơn công ty?
                - switch [ref=e139] [cursor=pointer]
            - region "Phương thức thanh toán" [ref=e141]:
              - generic [ref=e142]:
                - generic [ref=e143]: Thông tin thanh toán
                - button "Thay đổi phương thức thanh toán" [ref=e148] [cursor=pointer]:
                  - generic [ref=e149]: Thanh toán khi nhận hàng
                  - generic [ref=e156]: Thay đổi
            - region "Thông tin đơn hàng" [ref=e159]:
              - generic [ref=e160]:
                - button "Chọn mã ưu đãi" [ref=e161] [cursor=pointer]
                - generic [ref=e168]:
                  - paragraph [ref=e169]: Thông tin đơn hàng
                  - generic [ref=e170]:
                    - generic [ref=e171]:
                      - generic [ref=e172]: Tạm tính
                      - generic [ref=e173]: 40.790.000 đ
                    - generic [ref=e174]:
                      - generic [ref=e175]: Phí vận chuyển
                      - generic [ref=e176]: Miễn phí
                    - generic [ref=e177]:
                      - generic [ref=e178]: Tổng tiền
                      - generic [ref=e179]: 40.790.000 đ
            - paragraph [ref=e180]:
              - text: Bằng việc tiến hành đặt mua hàng, bạn đồng ý với
              - link "Điều khoản sử dụng" [ref=e181] [cursor=pointer]:
                - /url: /chinh-sach-su-dung.html
              - text: và
              - link "Chính sách xử lý dữ liệu cá nhân" [ref=e182] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
              - text: của Di Động Việt.
        - generic [ref=e185]:
          - button "Xem quà tặng" [ref=e186] [cursor=pointer]:
            - generic [ref=e192]: 0 Quà tặng
          - generic [ref=e193]:
            - generic [ref=e194]:
              - generic [ref=e195]: 40.790.000 đ
              - generic [ref=e196]:
                - generic [ref=e197]: Tiết kiệm
                - generic [ref=e198]: 1.200.000 đ
            - button "ĐẶT HÀNG (1)" [ref=e199] [cursor=pointer]
    - contentinfo [ref=e200]:
      - generic [ref=e202]:
        - generic [ref=e204]:
          - paragraph [ref=e205]:
            - button "Về chúng tôi"
          - list [ref=e209]:
            - listitem [ref=e210]:
              - link "Giới thiệu về công ty" [ref=e211] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=e212]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=e213] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=e214]:
              - link "Ưu đãi dành cho giáo dục" [ref=e215] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=e216]:
              - link "Danh sách cửa hàng" [ref=e217] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=e218]:
              - link "Tuyển dụng mới nhất" [ref=e219] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=e220]:
              - link "Hướng dẫn mua hàng online" [ref=e221] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=e222]:
              - link "Hướng dẫn mua hàng trả góp" [ref=e223] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e224]:
              - link "Hướng dẫn thanh toán VNPay" [ref=e225] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=e227]:
          - paragraph [ref=e228]:
            - button "Chính sách"
          - list [ref=e232]:
            - listitem [ref=e233]:
              - link "Chính sách bảo hành" [ref=e234] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=e235]:
              - link "Chính sách bán hàng" [ref=e236] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=e237]:
              - link "Chính sách bảo mật" [ref=e238] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=e239]:
              - link "Chính sách mua hàng trả góp" [ref=e240] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e241]:
              - link "Chính sách hoàn thuế" [ref=e242] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=e243]:
              - link "Chính sách D-Member" [ref=e244] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=e245]:
              - link "Chính sách giao hàng" [ref=e246] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=e247]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=e248] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=e249]:
          - generic [ref=e250]:
            - paragraph [ref=e251]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=e255]:
              - generic [ref=e256]:
                - generic [ref=e257]: Mua ngay
                - generic [ref=e258]:
                  - link "1800.6018" [ref=e259] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=e260]: (07:30 – 21:30)
              - generic [ref=e261]:
                - generic [ref=e262]: Bảo hành tại Di Động Việt
                - generic [ref=e263]:
                  - link "1800.6729" [ref=e264] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=e265]: (08:00 – 21:00)
              - generic [ref=e266]:
                - generic [ref=e267]: Góp ý
                - generic [ref=e268]:
                  - link "1800.6306" [ref=e269] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=e270]: (08:00 – 21:30)
          - generic [ref=e271]:
            - paragraph [ref=e272]:
              - button "Phương thức thanh toán"
            - list [ref=e276]:
              - listitem [ref=e277]:
                - img "Phương thức thanh toán" [ref=e278]
              - listitem [ref=e279]:
                - img "Phương thức thanh toán" [ref=e280]
              - listitem [ref=e281]:
                - img "Phương thức thanh toán" [ref=e282]
              - listitem [ref=e283]:
                - img "Phương thức thanh toán" [ref=e284]
              - listitem [ref=e285]:
                - img "Phương thức thanh toán" [ref=e286]
              - listitem [ref=e287]:
                - img "Phương thức thanh toán" [ref=e288]
              - listitem [ref=e289]:
                - link "Kim Ngân" [ref=e290] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=e291]
        - generic [ref=e292]:
          - generic [ref=e293]:
            - paragraph [ref=e294]:
              - button "Kết nối với Di Động Việt"
            - list [ref=e298]:
              - listitem [ref=e299]:
                - link "Zalo" [ref=e300] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=e301]:
                - link "Facebook" [ref=e302] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=e303]:
                - link "Instagram" [ref=e304] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=e305]:
                - link "YouTube" [ref=e306] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=e307]:
                - link "TikTok" [ref=e308] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=e309]:
            - paragraph [ref=e310]:
              - button "Đối tác của Di Động Việt"
            - list [ref=e314]:
              - listitem [ref=e315]:
                - link "Đối tác" [ref=e316] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=e317]
              - listitem [ref=e318]:
                - link "Đối tác" [ref=e319] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=e320]
          - generic [ref=e321]:
            - paragraph [ref=e322]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=e326]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=e328]
              - list [ref=e329]:
                - listitem [ref=e330]:
                  - link "Tải ứng dụng" [ref=e331] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=e332]
                - listitem [ref=e333]:
                  - link "Tải ứng dụng" [ref=e334] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=e335]
      - generic [ref=e338]:
        - generic [ref=e339]:
          - paragraph [ref=e340]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=e341]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=e342]:
          - listitem [ref=e343]:
            - link "NCSC" [ref=e344] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=e345]
          - listitem [ref=e346]:
            - link "Bộ Công Thương" [ref=e347] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=e348]
          - listitem [ref=e349]:
            - link "DMCA" [ref=e350] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=e351]
    - generic [ref=e353]:
      - status [ref=e354]:
        - button "Ngoài giờ trực rồi, cứ để lại lời nhắn nha!" [ref=e356] [cursor=pointer]
        - button "Ẩn gợi ý" [ref=e357] [cursor=pointer]
      - button "Hỗ trợ" [ref=e361] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=e369]: Thanh toán | Di Động Việt
```

# Test source

```ts
  337 |         expect(config.totalInterestAndFee).toBe(Number(correct!.fee));
  338 |     } finally {
  339 |         releaseHeld();
  340 |         await page.unroute(quoteUrl);
  341 |     }
  342 | });
  343 | 
  344 | 
  345 | async function f14Checkout(page: Page, product: string) {
  346 |   await asmOpenProduct(page, product);
  347 |   await asmClick(page.getByRole('button', { name: /^MUA NGAY$/i }).first());
  348 |   await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  349 |   await dismissCookies(page);
  350 |   await expect(page.locator('#payment-change-btn')).toBeVisible();
  351 | }
  352 | 
  353 | test('[DDV-THU-05] F14 – tải lại phương thức thanh toán sau lỗi mạng', async ({ page, context }) => {
  354 |   const isMethods = (url: URL) => url.pathname === '/api/fe/payment-gateways' && url.searchParams.get('type') === 'PAYMENT';
  355 |   let failedURL = '';
  356 |   let requestCount = 0;
  357 |   // Chỉ gây lỗi mạng ở yêu cầu tải danh sách đầu tiên.
  358 |   // Các yêu cầu sau vẫn nhận phản hồi thật từ máy chủ.
  359 |   await context.route(isMethods, async route => {
  360 |     requestCount++;
  361 |     if (!failedURL) {
  362 |       failedURL = route.request().url();
  363 |       await route.abort('internetdisconnected');
  364 |     } else await route.continue();
  365 |   });
  366 |   // Màu mặc định của A07 4G trong minh chứng cũ có thể đã hết hàng.
  367 |   // Dùng sản phẩm còn hàng hoặc đặt đường dẫn qua ASM09_PAYMENT_PRODUCT_URL.
  368 |   await Promise.all([
  369 |     page.waitForEvent('requestfailed', { predicate: r => isMethods(new URL(r.url())) }),
  370 |     f14Checkout(page, process.env.ASM09_PAYMENT_PRODUCT_URL ?? `${ASM_BASE}/dien-thoai/samsung-galaxy-a07-5g.html`),
  371 |   ]);
  372 |   expect(failedURL, 'Phải gây lỗi đúng yêu cầu tải danh sách phương thức thanh toán đầu tiên').toBeTruthy();
  373 | 
  374 |   const controlResponse = await context.request.get(failedURL);
  375 |   expect(controlResponse.ok(), 'Yêu cầu đối chứng khi có mạng phải thành công').toBe(true);
  376 |   const controlBody = await controlResponse.json();
  377 |   const onlineMethods = controlBody.data?.data;
  378 |   expect(Array.isArray(onlineMethods), 'Cấu trúc phản hồi API phương thức thanh toán đã thay đổi').toBe(true);
  379 |   expect(onlineMethods.length).toBeGreaterThan(0);
  380 | 
  381 |   const observations: { reopen: number; radioCount: number; requestCount: number }[] = [];
  382 |   for (let reopen = 1; reopen <= 3; reopen++) {
  383 |     await openMethods(page);
  384 |     // Quan sát trong thời gian xác định sau khi hết trạng thái đang tải;
  385 |     // đây là bước quan sát giao diện, không phải chạy lại ca kiểm thử.
  386 |     await expect(paymentDialog(page).getByText(/đang tải/i)).toHaveCount(0);
  387 |     await page.waitForTimeout(1000);
  388 |     observations.push({ reopen, radioCount: await paymentDialog(page).getByRole('radio').count(), requestCount });
  389 |     await asmAttach(page, `DDV-THU-05-reopen-${reopen}`, { failedURL, onlineMethods, observations });
  390 |     await closeMethods(page);
  391 |   }
  392 |   // Vào lại trang thanh toán từ giỏ hiện tại để làm đối chứng.
  393 |   // Tải lại trực tiếp có thể mất lựa chọn và chuyển về giỏ hàng.
  394 |   await page.goto(`${ASM_BASE}/cart`, { waitUntil: 'domcontentloaded' });
  395 |   const cartBuy = page.getByRole('button', { name: /^MUA NGAY\s*\(1\)$/i }).filter({ visible: true }).first();
  396 |   await expect(cartBuy, 'Giỏ đối chứng phải giữ đúng sản phẩm đã chọn').toBeVisible();
  397 |   await Promise.all([
  398 |     page.waitForResponse(response => isMethods(new URL(response.url())) && response.ok()),
  399 |     asmClick(cartBuy),
  400 |   ]);
  401 |   await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  402 |   await expect(page.locator('#payment-change-btn')).toContainText('Chuyển khoản ngân hàng');
  403 |   await openMethods(page);
  404 |   await expect(paymentDialog(page).getByRole('radio').first()).toBeVisible();
  405 |   await asmAttach(page, 'DDV-THU-05-reentry-control', { onlineMethodCount: onlineMethods.length, observations });
  406 |   expect(observations.some(o => o.radioCount > 0), 'Mở lại bộ chọn khi có mạng phải khôi phục danh sách thanh toán mà không cần tải lại trang').toBe(true);
  407 | });
  408 | 
  409 | test('[DDV-THU-06] F14 – COD tuân theo chính sách đơn từ 40 triệu', async ({ page, context }) => {
  410 |   const policy = await context.newPage();
  411 |   const policyURL = `${ASM_BASE}/chinh-sach-ban-hang.html`;
  412 |   const response = await policy.goto(policyURL, { waitUntil: 'domcontentloaded' });
  413 |   expect(response?.status(), 'Phải truy cập được chính sách bán hàng đang công bố').toBeLessThan(400);
  414 |   await dismissCookies(policy);
  415 |   const policyParagraphs = await policy.locator('main p').allTextContents();
  416 |   const clause = policyParagraphs.find(text => /từ\s*40\s*(?:\(bốn mươi\)\s*)?triệu\s*trở lên/i.test(text)) ?? '';
  417 |   expect(clause, 'Điều khoản đơn từ 40 triệu đã thay đổi; cần đối chiếu lại báo cáo trước khi kết luận').toMatch(/từ\s*40\s*(?:\(bốn mươi\)\s*)?triệu\s*trở lên/i);
  418 |   expect(clause, 'Chỉ kết luận không nhất quán khi chính sách hiện tại quy định rõ phải thanh toán trước').toMatch(/chỉ chấp nhận hình thức thanh toán trước/i);
  419 |   await asmAttach(policy, 'DDV-THU-06-published-policy', { policyURL, clause });
  420 |   await policy.close();
  421 | 
  422 |   await f14Checkout(page, `${ASM_BASE}/dien-thoai/iphone-18-pro-max.html`);
  423 |   const total = await asmCheckoutTotal(page);
  424 |   expect(total, 'Đơn kiểm thử phải đạt ngưỡng từ 40 triệu theo chính sách').toBeGreaterThanOrEqual(40_000_000);
  425 |   await openMethods(page);
  426 |   const cod = asmPaymentMethod(page, 'Thanh toán khi nhận hàng');
  427 |   const available = await cod.count() > 0 && await cod.locator('input[type="radio"]').isEnabled();
  428 |   let saved = false;
  429 |   if (available) {
  430 |     await cod.click();
  431 |     await expect(cod).toHaveAttribute('aria-checked', 'true');
  432 |     await paymentDialog(page).getByRole('button', { name: 'Xác nhận', exact: true }).click();
  433 |     await expect(paymentDialog(page)).toBeHidden();
  434 |     saved = (await page.locator('#payment-change-btn').innerText()).includes('Thanh toán khi nhận hàng');
  435 |   }
  436 |   await asmAttach(page, 'DDV-THU-06-COD-over-threshold', { total, policyURL, clause, available, saved });
> 437 |   expect(available && saved, 'Trang thanh toán không được cho lưu COD nếu chính sách yêu cầu đơn hàng phải thanh toán trước').toBe(false);
      |                                                                                                                               ^ Error: Trang thanh toán không được cho lưu COD nếu chính sách yêu cầu đơn hàng phải thanh toán trước
  438 | });
  439 | 
  440 | 
  441 | // F15: chỉ thao tác giỏ và xem trang thanh toán; không nhấn ĐẶT HÀNG/ĐẶT MUA TRẢ GÓP.
  442 | const f15Base = 'https://didongviet.vn';
  443 | const f15A07 = `${f15Base}/dien-thoai/samsung-galaxy-a07-5g.html`;
  444 | 
  445 | function f15CartRows(page: Page): Locator {
  446 |   return page.locator('main div.rounded-xl').filter({
  447 |     has: page.getByRole('button', { name: 'Xóa sản phẩm', exact: true }),
  448 |   }).filter({ has: page.getByRole('button', { name: 'Tăng số lượng', exact: true }) });
  449 | }
  450 | function f15Quantity(row: Locator): Locator {
  451 |   return row.getByRole('button', { name: 'Tăng số lượng', exact: true }).locator('xpath=../span');
  452 | }
  453 | function f15CartBuy(page: Page): Locator {
  454 |   return page.getByRole('button', { name: /^MUA NGAY\s*\(\d+\)$/i }).filter({ visible: true }).first();
  455 | }
  456 | function f15CheckoutOrder(page: Page): Locator {
  457 |   return page.getByRole('region', { name: 'Sản phẩm trong đơn hàng', exact: true });
  458 | }
  459 | async function f15CartReady(page: Page): Promise<void> {
  460 |   await page.getByRole('heading', { name: 'Giỏ hàng của bạn', exact: true }).waitFor();
  461 |   await expect(f15CartRows(page).first()).toBeVisible();
  462 |   await expect(f15Quantity(f15CartRows(page).first())).toHaveText(/^\d+$/);
  463 | }
  464 | async function f15Mutation(page: Page, path: string, method: string, action: () => Promise<unknown>): Promise<void> {
  465 |   const [response] = await Promise.all([
  466 |     page.waitForResponse(r => new URL(r.url()).pathname === path && r.request().method() === method),
  467 |     action(),
  468 |   ]);
  469 |   expect(response.ok(), `${method} ${path}: HTTP ${response.status()}`).toBeTruthy();
  470 | }
  471 | async function f15Add(page: Page): Promise<void> {
  472 |   await f15Mutation(page, '/api/fe/carts/add', 'POST', () =>
  473 |     asmClick(page.getByRole('button', { name: 'Thêm vào giỏ hàng', exact: true }).first()));
  474 | }
  475 | async function f15OpenCart(page: Page): Promise<void> {
  476 |   await asmClick(page.getByRole('link', { name: 'Giỏ hàng', exact: true }).first());
  477 |   await expect(page).toHaveURL(/\/cart(?:[/?#]|$)/);
  478 |   await f15CartReady(page);
  479 | }
  480 | async function f15Totals(page: Page): Promise<{ total: number; saving: number }> {
  481 |   // Thanh tổng tiền cố định có cùng cấu trúc ở giỏ và trang thanh toán; chọn bản đang hiển thị.
  482 |   const cta = page.getByRole('button', { name: /^(?:MUA NGAY|ĐẶT HÀNG)\s*\(\d+\)$/i })
  483 |     .filter({ visible: true }).first();
  484 |   const moneyBox = cta.locator('xpath=../..').locator('div.items-end').filter({ visible: true }).first();
  485 |   const total = asmMoney(await moneyBox.locator(':scope > span').first().innerText());
  486 |   const savingLabel = moneyBox.getByText('Tiết kiệm', { exact: true });
  487 |   const saving = await savingLabel.count() ? asmMoney(await savingLabel.locator('xpath=..').innerText()) : 0;
  488 |   return { total, saving };
  489 | }
  490 | async function f15Snapshot(page: Page): Promise<Record<string, unknown>> {
  491 |   return {
  492 |     url: page.url(),
  493 |     main: await page.locator('main').innerText(),
  494 |     quantities: await page.getByRole('button', { name: 'Tăng số lượng', exact: true })
  495 |       .locator('xpath=../span').allTextContents(),
  496 |     checked: await page.locator('main input[type="checkbox"]').evaluateAll(es =>
  497 |       es.map(e => (e as HTMLInputElement).checked)),
  498 |     notices: await page.locator('[role="alert"], [role="status"]').allTextContents(),
  499 |   };
  500 | }
  501 | 
  502 | test('[DDV-THU-07] [DDV_F14_029 mở rộng] F14 – Bộ chọn thanh toán giữ focus trong panel', async ({ page }) => {
  503 |   await asmOpenProduct(page, f15A07);
  504 |   await f15Add(page);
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
```