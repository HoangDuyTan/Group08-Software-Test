# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-04] F13 – SHB không được xác nhận bằng báo giá Sacombank còn cũ
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:249:5

# Error details

```
Error: Nút xác nhận phải bị khóa khi đang chờ báo giá SHB

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

```
Error: Khoản góp phải thuộc SHB, không phải Sacombank

expect(received).toBe(expected) // Object.is equality

Expected: 1696219
Received: 1697986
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
                  - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                  - img "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=e106]
                - generic [ref=e107]:
                  - generic [ref=e109]:
                    - link "Samsung Galaxy A07 5G 128GB Chính Hãng" [ref=e110] [cursor=pointer]:
                      - /url: /dien-thoai/samsung-galaxy-a07-5g.html?sku=CMH1004S1336-Green-DDVNew
                    - generic [ref=e111]: Xanh Lá Cây
                  - generic [ref=e114]:
                    - generic [ref=e115]:
                      - generic [ref=e116]: 4.990.000 đ
                      - generic [ref=e117]: 5.090.000 đ
                    - generic [ref=e119]:
                      - generic [ref=e120]: "Số lượng:"
                      - text: "1"
            - region "Thông tin giao hàng" [ref=e121]:
              - button "Chỉnh sửa địa chỉ nhận hàng" [ref=e122] [cursor=pointer]:
                - generic [ref=e127]:
                  - paragraph [ref=e128]: Địa chỉ nhận hàng
                  - paragraph [ref=e129]: Vui lòng thêm địa chỉ nhận hàng
            - region "Thông tin đơn hàng trả góp" [ref=e132]:
              - generic [ref=e133]:
                - heading "Thông tin trả góp" [level=3] [ref=e134]
                - button "Thay đổi" [ref=e136] [cursor=pointer]
              - generic [ref=e137]:
                - generic [ref=e138]:
                  - generic [ref=e139]: "Giá mua trả góp:"
                  - generic [ref=e140]: 4,990,000đ
                - generic [ref=e141]:
                  - generic [ref=e142]: "Trả mỗi tháng (3 tháng):"
                  - generic [ref=e143]: 1,697,986đ
                - generic [ref=e144]:
                  - generic [ref=e145]: "Phí chuyển đổi trả góp:"
                  - generic [ref=e146]: 103,958đ
                - generic [ref=e147]:
                  - generic [ref=e148]: "Tổng tiền phải trả:"
                  - generic [ref=e149]: 5,093,958đ
                - generic [ref=e150]:
                  - generic [ref=e151]: "Đối tác trả góp:"
                  - generic [ref=e152]: OnePay (Trả góp)
                - generic [ref=e153]:
                  - generic [ref=e154]: "Ngân hàng trả góp:"
                  - generic [ref=e155]: SHBAVNVX VISA
            - region "Thông tin đơn hàng" [ref=e156]:
              - generic [ref=e158]:
                - paragraph [ref=e159]: Thông tin đơn hàng
                - generic [ref=e160]:
                  - generic [ref=e161]:
                    - generic [ref=e162]: Tạm tính
                    - generic [ref=e163]: 4.990.000 đ
                  - generic [ref=e164]:
                    - generic [ref=e165]: Phí vận chuyển
                    - generic [ref=e166]: Miễn phí
                  - generic [ref=e167]:
                    - generic [ref=e168]: Tổng tiền
                    - generic [ref=e169]: 4.990.000 đ
            - paragraph [ref=e170]:
              - text: Bằng việc tiến hành đặt mua hàng, bạn đồng ý với
              - link "Điều khoản sử dụng" [ref=e171] [cursor=pointer]:
                - /url: /chinh-sach-su-dung.html
              - text: và
              - link "Chính sách xử lý dữ liệu cá nhân" [ref=e172] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
              - text: của Di Động Việt.
        - generic [ref=e175]:
          - button "Xem quà tặng" [ref=e176] [cursor=pointer]:
            - generic [ref=e182]: 0 Quà tặng
          - generic [ref=e183]:
            - generic [ref=e184]:
              - generic [ref=e185]: 4.990.000 đ
              - generic [ref=e186]:
                - generic [ref=e187]: Tiết kiệm
                - generic [ref=e188]: 100.000 đ
            - button "ĐẶT MUA TRẢ GÓP" [ref=e189] [cursor=pointer]
    - contentinfo [ref=e190]:
      - generic [ref=e192]:
        - generic [ref=e194]:
          - paragraph [ref=e195]:
            - button "Về chúng tôi"
          - list [ref=e199]:
            - listitem [ref=e200]:
              - link "Giới thiệu về công ty" [ref=e201] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=e202]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=e203] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=e204]:
              - link "Ưu đãi dành cho giáo dục" [ref=e205] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=e206]:
              - link "Danh sách cửa hàng" [ref=e207] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=e208]:
              - link "Tuyển dụng mới nhất" [ref=e209] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=e210]:
              - link "Hướng dẫn mua hàng online" [ref=e211] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=e212]:
              - link "Hướng dẫn mua hàng trả góp" [ref=e213] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e214]:
              - link "Hướng dẫn thanh toán VNPay" [ref=e215] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=e217]:
          - paragraph [ref=e218]:
            - button "Chính sách"
          - list [ref=e222]:
            - listitem [ref=e223]:
              - link "Chính sách bảo hành" [ref=e224] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=e225]:
              - link "Chính sách bán hàng" [ref=e226] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=e227]:
              - link "Chính sách bảo mật" [ref=e228] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=e229]:
              - link "Chính sách mua hàng trả góp" [ref=e230] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e231]:
              - link "Chính sách hoàn thuế" [ref=e232] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=e233]:
              - link "Chính sách D-Member" [ref=e234] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=e235]:
              - link "Chính sách giao hàng" [ref=e236] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=e237]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=e238] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=e239]:
          - generic [ref=e240]:
            - paragraph [ref=e241]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=e245]:
              - generic [ref=e246]:
                - generic [ref=e247]: Mua ngay
                - generic [ref=e248]:
                  - link "1800.6018" [ref=e249] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=e250]: (07:30 – 21:30)
              - generic [ref=e251]:
                - generic [ref=e252]: Bảo hành tại Di Động Việt
                - generic [ref=e253]:
                  - link "1800.6729" [ref=e254] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=e255]: (08:00 – 21:00)
              - generic [ref=e256]:
                - generic [ref=e257]: Góp ý
                - generic [ref=e258]:
                  - link "1800.6306" [ref=e259] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=e260]: (08:00 – 21:30)
          - generic [ref=e261]:
            - paragraph [ref=e262]:
              - button "Phương thức thanh toán"
            - list [ref=e266]:
              - listitem [ref=e267]:
                - img "Phương thức thanh toán" [ref=e268]
              - listitem [ref=e269]:
                - img "Phương thức thanh toán" [ref=e270]
              - listitem [ref=e271]:
                - img "Phương thức thanh toán" [ref=e272]
              - listitem [ref=e273]:
                - img "Phương thức thanh toán" [ref=e274]
              - listitem [ref=e275]:
                - img "Phương thức thanh toán" [ref=e276]
              - listitem [ref=e277]:
                - img "Phương thức thanh toán" [ref=e278]
              - listitem [ref=e279]:
                - link "Kim Ngân" [ref=e280] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=e281]
        - generic [ref=e282]:
          - generic [ref=e283]:
            - paragraph [ref=e284]:
              - button "Kết nối với Di Động Việt"
            - list [ref=e288]:
              - listitem [ref=e289]:
                - link "Zalo" [ref=e290] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=e291]:
                - link "Facebook" [ref=e292] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=e293]:
                - link "Instagram" [ref=e294] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=e295]:
                - link "YouTube" [ref=e296] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=e297]:
                - link "TikTok" [ref=e298] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=e299]:
            - paragraph [ref=e300]:
              - button "Đối tác của Di Động Việt"
            - list [ref=e304]:
              - listitem [ref=e305]:
                - link "Đối tác" [ref=e306] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=e307]
              - listitem [ref=e308]:
                - link "Đối tác" [ref=e309] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=e310]
          - generic [ref=e311]:
            - paragraph [ref=e312]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=e316]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=e318]
              - list [ref=e319]:
                - listitem [ref=e320]:
                  - link "Tải ứng dụng" [ref=e321] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=e322]
                - listitem [ref=e323]:
                  - link "Tải ứng dụng" [ref=e324] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=e325]
      - generic [ref=e328]:
        - generic [ref=e329]:
          - paragraph [ref=e330]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=e331]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=e332]:
          - listitem [ref=e333]:
            - link "NCSC" [ref=e334] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=e335]
          - listitem [ref=e336]:
            - link "Bộ Công Thương" [ref=e337] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=e338]
          - listitem [ref=e339]:
            - link "DMCA" [ref=e340] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=e341]
    - button "Hỗ trợ" [ref=e344] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=e352]: Thanh toán | Di Động Việt
```

# Test source

```ts
  235 |     await search.fill('');
  236 |     const afterClear = await f13BankNames(page);
  237 |     await asmAttach(page, 'DDV-THU-03-search-cleared', { banks: afterClear });
  238 |     // Đối chứng: đổi cổng trả góp khôi phục danh sách ngân hàng từ dữ liệu thật.
  239 |     await asmClick(f13Logo(page, 'Kim Ngân (Trả góp)'));
  240 |     await asmClick(f13Logo(page, 'Payoo (Trả góp)'));
  241 |     await expect(f13Logo(page, 'BIDV')).toBeVisible();
  242 |     const restored = await f13BankNames(page);
  243 |     await asmAttach(page, 'DDV-THU-03-provider-control', { banks: restored });
  244 |     expect(response.ok(), 'Báo giá ACB phải thành công; lỗi mạng chưa chứng minh được lỗi chức năng này').toBe(true);
  245 |     expect(afterClear, 'Chọn ACB rồi xóa tìm kiếm phải tiếp tục cho phép chọn BIDV').toContain('BIDV');
  246 |     expect(afterSelect, 'Ngân hàng ACB đã chọn phải còn được thể hiện trong bộ chọn').toContain('ACB');
  247 | });
  248 | 
  249 | test('[DDV-THU-04] F13 – SHB không được xác nhận bằng báo giá Sacombank còn cũ', async ({ page }) => {
  250 |     await f13Open(page, 'credit');
  251 |     const banksPromise = page.waitForResponse(response => /\/api\/fe\/installment\/19\/banks$/.test(new URL(response.url()).pathname));
  252 |     await asmClick(f13Logo(page, 'OnePay (Trả góp)'));
  253 |     await banksPromise;
  254 |     await f13ExpandBanks(page);
  255 |     await asmClick(f13Logo(page, 'Sacombank'));
  256 |     const oldPromise = page.waitForResponse(response => /\/api\/fe\/installment\/19\/loan-calculator$/.test(new URL(response.url()).pathname)
  257 |         && f13RequestData(response).bankCode === 'SACLVNVX');
  258 |     await asmClick(f13Logo(page, 'Visa'));
  259 |     const oldResponse = await oldPromise;
  260 |     const oldData: unknown = await oldResponse.json();
  261 |     await expect(f13Table(page)).toBeVisible();
  262 |     const oldPlan = f13Objects(oldData).find(value => Number(value.month) === 3 && value.totalAmount !== undefined);
  263 |     await asmAttach(page, 'DDV-THU-04-Sacombank-ready', { data: oldData });
  264 |     expect(oldResponse.ok(), 'Báo giá Sacombank đối chứng phải tải thành công').toBe(true);
  265 |     expect(oldPlan, 'Sacombank hiện tại phải hỗ trợ kỳ hạn 3 tháng').toBeTruthy();
  266 |     await asmClick(page.locator('main').getByRole('button', { name: '3 tháng', exact: true }));
  267 |     await expect.poll(async () => asmMoney(await f13Row(page, 'Trả mỗi tháng').innerText())).toBe(Number(oldPlan!.amountByMonth));
  268 | 
  269 |     // Giữ ổn định khoảng thời gian đang chờ báo giá để tái hiện lỗi.
  270 |     // Lấy phản hồi SHB thật rồi trì hoãn việc chuyển về giao diện;
  271 |     // không sửa số tiền hoặc ngân hàng trong phản hồi.
  272 |     // Các lần ghi minh chứng ban đầu dùng độ trễ mạng tự nhiên.
  273 |     let releaseHeld: () => void = () => {};
  274 |     const gate = new Promise<void>(resolve => { releaseHeld = resolve; });
  275 |     let heldReady = false;
  276 |     let routeFailure: string | undefined;
  277 |     let newData: unknown;
  278 |     let fulfillFinished: Promise<void> = Promise.resolve();
  279 |     let finishFulfill: () => void = () => {};
  280 |     fulfillFinished = new Promise<void>(resolve => { finishFulfill = resolve; });
  281 |     const quoteUrl = '**/api/fe/installment/19/loan-calculator';
  282 |     await page.route(quoteUrl, async route => {
  283 |         const input = route.request().postDataJSON() as Record<string, unknown>;
  284 |         if (input.bankCode !== 'SHBAVNVX' || input.methodCode !== 'VISA') { await route.fallback(); return; }
  285 |         try {
  286 |             const original = await route.fetch();
  287 |             expect(original.ok(), 'Báo giá SHB thật phải thành công').toBe(true);
  288 |             newData = await original.json();
  289 |             heldReady = true;
  290 |             await gate;
  291 |             await route.fulfill({ response: original });
  292 |         } catch (error) {
  293 |             routeFailure = String(error);
  294 |             heldReady = true;
  295 |             await route.abort().catch(() => {});
  296 |         } finally { finishFulfill(); }
  297 |     });
  298 |     try {
  299 |         await asmClick(f13Logo(page, 'SHB'));
  300 |         await asmClick(f13Logo(page, 'Visa'));
  301 |         await expect.poll(() => heldReady, { timeout: 30_000, message: 'Phải nhận được báo giá SHB thật để kiểm tra lúc giao diện đang chờ phản hồi' }).toBe(true);
  302 |         await asmAttach(page, 'DDV-THU-04-quote-route', { routeFailure, originalSHBResponse: newData });
  303 |         expect(routeFailure, 'Không được tính lỗi lấy hoặc chuyển tiếp phản hồi thành lỗi chức năng ngân hàng').toBeUndefined();
  304 |         const confirm = page.getByRole('button', { name: /^XÁC NHẬN TRẢ GÓP$/i });
  305 |         const enabledWhilePending = await confirm.isEnabled();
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
> 335 |         expect(config.monthlyPayment, 'Khoản góp phải thuộc SHB, không phải Sacombank').toBe(Number(correct!.amountByMonth));
      |                                                                                         ^ Error: Khoản góp phải thuộc SHB, không phải Sacombank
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
```