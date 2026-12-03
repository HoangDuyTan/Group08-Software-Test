# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-05] F14 – tải lại phương thức thanh toán sau lỗi mạng
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:353:5

# Error details

```
Error: Mở lại bộ chọn khi có mạng phải khôi phục danh sách thanh toán mà không cần tải lại trang

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic:
  - generic [aria-hidden]:
    - generic:
      - complementary:
        - generic:
          - generic:
            - link:
              - /url: https://didongviet.vn/dien-thoai/samsung-galaxy-z-fold8.html
              - generic: Z Fold8 ưu đãi giá sốc
            - link:
              - /url: /cua-hang-gan-ban
              - generic: Cửa hàng
          - generic:
            - generic: Mở cửa 8:00 - 21:30
            - link:
              - /url: /order-tracking
              - generic: Tra cứu đơn hàng
      - banner:
        - generic:
          - generic:
            - generic:
              - link:
                - /url: /
              - button:
                - generic: Danh mục
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - searchbox
              - generic:
                - link:
                  - /url: tel:18006018
                  - generic: "1800.6018"
                - link:
                  - /url: /cart
                  - generic: "1"
                  - generic: Giỏ hàng
                - button:
                  - generic: Đăng nhập
      - generic:
        - navigation:
          - group:
            - generic:
              - generic:
                - group:
                  - link:
                    - /url: /dien-thoai.html
                    - generic: Điện thoại
                - group:
                  - link:
                    - /url: /may-tinh-bang.html
                    - generic: Tablet
                - group:
                  - link:
                    - /url: /apple-macbook-imac.html
                    - generic: Macbook
                - group:
                  - link:
                    - /url: https://didongviet.vn/he-sinh-thai-apple.html
                    - generic: Hệ sinh thái Apple
                - group:
                  - link:
                    - /url: /may-cu-gia-re.html
                    - generic: Máy cũ
                - group:
                  - link:
                    - /url: https://didongviet.vn/gia-dung-bear.html
                    - generic: Gia dụng Bear
                - group:
                  - link:
                    - /url: /thiet-bi-cong-nghe.html
                    - generic: Thiết bị công nghệ
                - group:
                  - link:
                    - /url: /dong-ho-thong-minh.html
                    - generic: Đồng hồ
                - group:
                  - link:
                    - /url: /thiet-bi-am-thanh.html
                    - generic: Âm thanh
                - group:
                  - link:
                    - /url: /phu-kien.html
                    - generic: Phụ kiện
                - group:
                  - link:
                    - /url: /trade-in.html
                    - generic: Thu cũ đổi mới
            - button
    - main:
      - generic:
        - generic:
          - generic:
            - generic:
              - generic:
                - button
                - heading [level=1]: Thanh toán
            - generic:
              - region:
                - generic:
                  - generic:
                    - generic:
                      - link:
                        - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                      - generic:
                        - generic:
                          - generic:
                            - link:
                              - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                              - text: Samsung Galaxy A07 5G 128GB Chính Hãng
                            - generic: Xanh Lá Cây
                        - generic:
                          - generic:
                            - generic: 4.990.000 đ
                            - generic: 5.090.000 đ
                          - generic:
                            - generic:
                              - generic: "Số lượng:"
                              - text: "1"
              - region:
                - button:
                  - generic:
                    - paragraph: Địa chỉ nhận hàng
                    - paragraph: Vui lòng thêm địa chỉ nhận hàng
              - region:
                - generic:
                  - generic:
                    - generic: Xuất hoá đơn công ty?
                    - switch
              - region:
                - generic:
                  - generic: Thông tin thanh toán
                  - generic:
                    - button [active]:
                      - generic: Chuyển khoản ngân hàng
                      - generic: Thay đổi
              - region:
                - generic:
                  - button:
                    - generic: Chọn mã ưu đãi
                  - generic:
                    - paragraph: Thông tin đơn hàng
                    - generic:
                      - generic:
                        - generic: Tạm tính
                        - generic: 4.990.000 đ
                      - generic:
                        - generic: Phí vận chuyển
                        - generic: Miễn phí
                      - generic:
                        - generic: Tổng tiền
                        - generic: 4.990.000 đ
              - paragraph:
                - text: Bằng việc tiến hành đặt mua hàng, bạn đồng ý với
                - link:
                  - /url: /chinh-sach-su-dung.html
                  - text: Điều khoản sử dụng
                - text: và
                - link:
                  - /url: /chinh-sach-bao-mat.html
                  - text: Chính sách xử lý dữ liệu cá nhân
                - text: của Di Động Việt.
          - generic:
            - generic:
              - generic:
                - button:
                  - generic: 0 Quà tặng
                - generic:
                  - generic:
                    - generic: 4.990.000 đ
                    - generic:
                      - generic: Tiết kiệm
                      - generic: 100.000 đ
                  - button: ĐẶT HÀNG (1)
    - contentinfo:
      - generic:
        - generic:
          - generic:
            - generic:
              - paragraph:
                - button:
                  - generic: Về chúng tôi
              - generic:
                - generic:
                  - generic:
                    - list:
                      - listitem:
                        - link:
                          - /url: /gioi-thieu.html
                          - text: Giới thiệu về công ty
                      - listitem:
                        - link:
                          - /url: /dich-vu-khach-hang-doanh-nghiep.html
                          - text: Liên hệ hợp tác kinh doanh (B2B)
                      - listitem:
                        - link:
                          - /url: /apple-giao-duc.html
                          - text: Ưu đãi dành cho giáo dục
                      - listitem:
                        - link:
                          - /url: /cua-hang-gan-ban.html
                          - text: Danh sách cửa hàng
                      - listitem:
                        - link:
                          - /url: https://tuyendung.didongviet.vn/
                          - text: Tuyển dụng mới nhất
                      - listitem:
                        - link:
                          - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
                          - text: Hướng dẫn mua hàng online
                      - listitem:
                        - link:
                          - /url: /mua-hang-tra-gop.html
                          - text: Hướng dẫn mua hàng trả góp
                      - listitem:
                        - link:
                          - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
                          - text: Hướng dẫn thanh toán VNPay
          - generic:
            - generic:
              - paragraph:
                - button:
                  - generic: Chính sách
              - generic:
                - generic:
                  - generic:
                    - list:
                      - listitem:
                        - link:
                          - /url: /chinh-sach-bao-hanh.html
                          - text: Chính sách bảo hành
                      - listitem:
                        - link:
                          - /url: /chinh-sach-ban-hang.html
                          - text: Chính sách bán hàng
                      - listitem:
                        - link:
                          - /url: /chinh-sach-bao-mat.html
                          - text: Chính sách bảo mật
                      - listitem:
                        - link:
                          - /url: /mua-hang-tra-gop.html
                          - text: Chính sách mua hàng trả góp
                      - listitem:
                        - link:
                          - /url: https://didongviet.vn/vat-refund.html
                          - text: Chính sách hoàn thuế
                      - listitem:
                        - link:
                          - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
                          - text: Chính sách D-Member
                      - listitem:
                        - link:
                          - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
                          - text: Chính sách giao hàng
                      - listitem:
                        - link:
                          - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
                          - text: Trung tâm bảo hành Apple tại Việt Nam
          - generic:
            - generic:
              - paragraph:
                - button:
                  - generic: Tổng đài hỗ trợ
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - generic: Mua ngay
                        - generic:
                          - link:
                            - /url: tel:1800.6018
                            - text: "1800.6018"
                          - generic: (07:30 – 21:30)
                      - generic:
                        - generic: Bảo hành tại Di Động Việt
                        - generic:
                          - link:
                            - /url: tel:1800.6729
                            - text: "1800.6729"
                          - generic: (08:00 – 21:00)
                      - generic:
                        - generic: Góp ý
                        - generic:
                          - link:
                            - /url: tel:1800.6306
                            - text: "1800.6306"
                          - generic: (08:00 – 21:30)
            - generic:
              - paragraph:
                - button:
                  - generic: Phương thức thanh toán
              - generic:
                - generic:
                  - generic:
                    - list:
                      - listitem
                      - listitem
                      - listitem
                      - listitem
                      - listitem
                      - listitem
                      - listitem:
                        - link:
                          - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
          - generic:
            - generic:
              - paragraph:
                - button:
                  - generic: Kết nối với Di Động Việt
              - generic:
                - generic:
                  - generic:
                    - list:
                      - listitem:
                        - link:
                          - /url: https://zalo.me/2858385037676592618
                      - listitem:
                        - link:
                          - /url: https://www.facebook.com/didongviet/
                      - listitem:
                        - link:
                          - /url: https://www.instagram.com/didongvietvn/
                      - listitem:
                        - link:
                          - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
                      - listitem:
                        - link:
                          - /url: https://www.tiktok.com/@didongviet_official
            - generic:
              - paragraph:
                - button:
                  - generic: Đối tác của Di Động Việt
              - generic:
                - generic:
                  - generic:
                    - list:
                      - listitem:
                        - link:
                          - /url: https://viendidong.com/
                      - listitem:
                        - link:
                          - /url: /
            - generic:
              - paragraph:
                - button:
                  - generic: Tải ứng dụng nhận nhiều ưu đãi
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - list:
                        - listitem:
                          - link:
                            - /url: https://apps.apple.com/us/app/id1601673953
                        - listitem:
                          - link:
                            - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
      - generic:
        - generic:
          - generic:
            - generic:
              - paragraph: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
              - paragraph: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
            - list:
              - listitem:
                - link:
                  - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - listitem:
                - link:
                  - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - listitem:
                - link:
                  - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
    - generic:
      - generic:
        - button
  - region "Notifications alt+T"
  - alert: Thanh toán | Di Động Việt
  - dialog [ref=f1e2]:
    - generic [ref=f1e3]:
      - generic [ref=f1e4]:
        - heading "Chọn phương thức thanh toán" [level=2] [ref=f1e5]
        - button "Đóng" [ref=f1e6] [cursor=pointer]
      - generic [ref=f1e15]:
        - radio "Chuyển khoản ngân hàng Chuyển khoản ngân hàng Thanh toán Chuyển khoản Ngân hàng (SePay)" [checked] [ref=f1e16] [cursor=pointer]:
          - radio [checked] [ref=f1e19]
          - img "Chuyển khoản ngân hàng" [ref=f1e22]
          - generic [ref=f1e23]:
            - generic [ref=f1e24]: Chuyển khoản ngân hàng
            - generic [ref=f1e25]: Thanh toán Chuyển khoản Ngân hàng (SePay)
        - radio "Thanh toán khi nhận hàng Thanh toán khi nhận hàng" [ref=f1e26] [cursor=pointer]:
          - radio [ref=f1e29]
          - img "Thanh toán khi nhận hàng" [ref=f1e31]
          - generic [ref=f1e32]: Thanh toán khi nhận hàng
        - radio "Apple Pay Apple Pay Thanh toán một chạm Apple Pay" [ref=f1e34] [cursor=pointer]:
          - radio [ref=f1e37]
          - img "Apple Pay" [ref=f1e39]
          - generic [ref=f1e40]:
            - generic [ref=f1e41]: Apple Pay
            - generic [ref=f1e42]: Thanh toán một chạm Apple Pay
        - radio "Kim Ngân Pay Kim Ngân Pay Thanh toán Online hơn 30 Ngân hàng" [ref=f1e43] [cursor=pointer]:
          - radio [ref=f1e46]
          - img "Kim Ngân Pay" [ref=f1e48]
          - generic [ref=f1e49]:
            - generic [ref=f1e50]: Kim Ngân Pay
            - generic [ref=f1e51]: Thanh toán Online hơn 30 Ngân hàng
        - radio "Payoo Payoo Thanh toán Online hơn 29 Ngân hàng" [ref=f1e52] [cursor=pointer]:
          - radio [ref=f1e55]
          - img "Payoo" [ref=f1e57]
          - generic [ref=f1e58]:
            - generic [ref=f1e59]: Payoo
            - generic [ref=f1e60]: Thanh toán Online hơn 29 Ngân hàng
        - radio "OnePay OnePay Thanh toán Online hơn 24 Ngân hàng" [ref=f1e61] [cursor=pointer]:
          - radio [ref=f1e64]
          - img "OnePay" [ref=f1e66]
          - generic [ref=f1e67]:
            - generic [ref=f1e68]: OnePay
            - generic [ref=f1e69]: Thanh toán Online hơn 24 Ngân hàng
        - radio "Zalopay Zalopay Thanh toán qua Ví & Tài khoản Trả sau" [ref=f1e70] [cursor=pointer]:
          - radio [ref=f1e73]
          - img "Zalopay" [ref=f1e75]
          - generic [ref=f1e76]:
            - generic [ref=f1e77]: Zalopay
            - generic [ref=f1e78]: Thanh toán qua Ví & Tài khoản Trả sau
        - radio "VNPay VNPay Thanh toán qua VNPay" [ref=f1e79] [cursor=pointer]:
          - radio [ref=f1e82]
          - img "VNPay" [ref=f1e84]
          - generic [ref=f1e85]:
            - generic [ref=f1e86]: VNPay
            - generic [ref=f1e87]: Thanh toán qua VNPay
        - radio "MoMo MoMo Thanh toán qua MoMo" [ref=f1e88] [cursor=pointer]:
          - radio [ref=f1e91]
          - img "MoMo" [ref=f1e93]
          - generic [ref=f1e94]:
            - generic [ref=f1e95]: MoMo
            - generic [ref=f1e96]: Thanh toán qua MoMo
      - button "Xác nhận" [ref=f1e99] [cursor=pointer]
```

# Test source

```ts
  306 |         await asmAttach(page, 'DDV-THU-04-SHB-pending', { enabledWhilePending, originalSHBResponse: newData });
  307 |         // Chỉ xác nhận cấu hình trả góp đã được cho phép; không gửi đơn hàng.
  308 |         if (enabledWhilePending) {
  309 |             await confirm.click();
  310 |             await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  311 |         }
  312 |         releaseHeld();
  313 |         await fulfillFinished;
  314 |         if (!enabledWhilePending) {
  315 |             await expect.poll(async () => asmMoney(await f13Row(page, 'Trả mỗi tháng').innerText()))
  316 |                 .toBe(Number(f13Objects(newData).find(value => Number(value.month) === 3)?.amountByMonth));
  317 |             await expect(confirm).toBeEnabled();
  318 |             await asmClick(confirm);
  319 |             await expect(page).toHaveURL(/\/checkout(?:[/?#]|$)/);
  320 |         }
  321 |         // Dùng cùng khoảng quan sát như minh chứng trang thanh toán đã ghi nhận.
  322 |         await page.waitForTimeout(2_000);
  323 |         const config = await page.evaluate(() => {
  324 |             const raw = localStorage.getItem('ddv-checkout');
  325 |             const parsed = raw ? JSON.parse(raw) : {};
  326 |             return (parsed.state ?? parsed).installmentData;
  327 |         });
  328 |         const correct = f13Objects(newData).find(value => Number(value.month) === 3 && value.totalAmount !== undefined);
  329 |         await asmAttach(page, 'DDV-THU-04-checkout-after-response', { enabledWhilePending, config, correct, originalSHBResponse: newData });
  330 |         expect.soft(enabledWhilePending, 'Nút xác nhận phải bị khóa khi đang chờ báo giá SHB').toBe(false);
  331 |         expect(config, 'Trang thanh toán cần có cấu hình trả góp').toBeTruthy();
  332 |         expect(config.bankCode).toBe('SHBAVNVX');
  333 |         expect(config.cardType).toBe('VISA');
  334 |         expect(correct, 'Báo giá SHB hiện tại cần gói 3 tháng').toBeTruthy();
  335 |         expect(config.monthlyPayment, 'Khoản góp phải thuộc SHB, không phải Sacombank').toBe(Number(correct!.amountByMonth));
  336 |         expect(config.totalAmount, 'Tổng tiền phải thuộc cùng báo giá SHB').toBe(Number(correct!.totalAmount));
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
> 406 |   expect(observations.some(o => o.radioCount > 0), 'Mở lại bộ chọn khi có mạng phải khôi phục danh sách thanh toán mà không cần tải lại trang').toBe(true);
      |                                                                                                                                                 ^ Error: Mở lại bộ chọn khi có mạng phải khôi phục danh sách thanh toán mà không cần tải lại trang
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
  437 |   expect(available && saved, 'Trang thanh toán không được cho lưu COD nếu chính sách yêu cầu đơn hàng phải thanh toán trước').toBe(false);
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
```