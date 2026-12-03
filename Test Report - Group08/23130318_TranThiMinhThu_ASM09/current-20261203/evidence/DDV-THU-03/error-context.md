# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-03] F13 – Payoo giữ bộ chọn ngân hàng sau khi chọn ACB
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:217:5

# Error details

```
Error: Chọn ACB rồi xóa tìm kiếm phải tiếp tục cho phép chọn BIDV

expect(received).toContain(expected) // indexOf

Expected value: "BIDV"
Received array: []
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
                - button [active] [ref=e137] [cursor=pointer]:
                  - img "Payoo (Trả góp)" [ref=e139]
            - generic [ref=e140]:
              - generic [ref=e141]:
                - generic [ref=e142]: "1"
                - generic [ref=e143]: Chọn ngân hàng trả góp
              - generic [ref=e144]:
                - textbox "Tìm tên ngân hàng" [ref=e146]
                - generic [ref=e147]:
                  - button [ref=e148] [cursor=pointer]:
                    - img "ACB" [ref=e149]
                  - button [ref=e150] [cursor=pointer]:
                    - img "BIDV" [ref=e151]
                  - button [ref=e152] [cursor=pointer]:
                    - img "BVBank" [ref=e153]
                  - button [ref=e154] [cursor=pointer]:
                    - img "Eximbank" [ref=e155]
                  - button [ref=e156] [cursor=pointer]:
                    - img "HD SAISON" [ref=e157]
                  - button [ref=e158] [cursor=pointer]:
                    - img "HDBank" [ref=e159]
                  - button [ref=e160] [cursor=pointer]:
                    - img "Home Credit" [ref=e161]
                  - button [ref=e162] [cursor=pointer]:
                    - img "HSBC" [ref=e163]
                  - button [ref=e164] [cursor=pointer]:
                    - img "KIENLONGBANK" [ref=e165]
                  - button [ref=e166] [cursor=pointer]:
                    - img "LOTTE Finance" [ref=e167]
                  - button [ref=e168] [cursor=pointer]:
                    - img "LPBank" [ref=e169]
                  - button [ref=e170] [cursor=pointer]:
                    - img "MB" [ref=e171]
                - button "Xem thêm" [ref=e172] [cursor=pointer]
            - generic [ref=e176]:
              - generic [ref=e177]: "2"
              - generic [ref=e178]: Chọn gói trả góp
            - generic [ref=e179]:
              - button "Xác nhận trả góp" [disabled]
    - contentinfo [ref=e180]:
      - generic [ref=e182]:
        - generic [ref=e184]:
          - paragraph [ref=e185]:
            - button "Về chúng tôi"
          - list [ref=e189]:
            - listitem [ref=e190]:
              - link "Giới thiệu về công ty" [ref=e191] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=e192]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=e193] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=e194]:
              - link "Ưu đãi dành cho giáo dục" [ref=e195] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=e196]:
              - link "Danh sách cửa hàng" [ref=e197] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=e198]:
              - link "Tuyển dụng mới nhất" [ref=e199] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=e200]:
              - link "Hướng dẫn mua hàng online" [ref=e201] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=e202]:
              - link "Hướng dẫn mua hàng trả góp" [ref=e203] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e204]:
              - link "Hướng dẫn thanh toán VNPay" [ref=e205] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=e207]:
          - paragraph [ref=e208]:
            - button "Chính sách"
          - list [ref=e212]:
            - listitem [ref=e213]:
              - link "Chính sách bảo hành" [ref=e214] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=e215]:
              - link "Chính sách bán hàng" [ref=e216] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=e217]:
              - link "Chính sách bảo mật" [ref=e218] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=e219]:
              - link "Chính sách mua hàng trả góp" [ref=e220] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e221]:
              - link "Chính sách hoàn thuế" [ref=e222] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=e223]:
              - link "Chính sách D-Member" [ref=e224] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=e225]:
              - link "Chính sách giao hàng" [ref=e226] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=e227]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=e228] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=e229]:
          - generic [ref=e230]:
            - paragraph [ref=e231]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=e235]:
              - generic [ref=e236]:
                - generic [ref=e237]: Mua ngay
                - generic [ref=e238]:
                  - link "1800.6018" [ref=e239] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=e240]: (07:30 – 21:30)
              - generic [ref=e241]:
                - generic [ref=e242]: Bảo hành tại Di Động Việt
                - generic [ref=e243]:
                  - link "1800.6729" [ref=e244] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=e245]: (08:00 – 21:00)
              - generic [ref=e246]:
                - generic [ref=e247]: Góp ý
                - generic [ref=e248]:
                  - link "1800.6306" [ref=e249] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=e250]: (08:00 – 21:30)
          - generic [ref=e251]:
            - paragraph [ref=e252]:
              - button "Phương thức thanh toán"
            - list [ref=e256]:
              - listitem [ref=e257]:
                - img "Phương thức thanh toán" [ref=e258]
              - listitem [ref=e259]:
                - img "Phương thức thanh toán" [ref=e260]
              - listitem [ref=e261]:
                - img "Phương thức thanh toán" [ref=e262]
              - listitem [ref=e263]:
                - img "Phương thức thanh toán" [ref=e264]
              - listitem [ref=e265]:
                - img "Phương thức thanh toán" [ref=e266]
              - listitem [ref=e267]:
                - img "Phương thức thanh toán" [ref=e268]
              - listitem [ref=e269]:
                - link "Kim Ngân" [ref=e270] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=e271]
        - generic [ref=e272]:
          - generic [ref=e273]:
            - paragraph [ref=e274]:
              - button "Kết nối với Di Động Việt"
            - list [ref=e278]:
              - listitem [ref=e279]:
                - link "Zalo" [ref=e280] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=e281]:
                - link "Facebook" [ref=e282] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=e283]:
                - link "Instagram" [ref=e284] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=e285]:
                - link "YouTube" [ref=e286] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=e287]:
                - link "TikTok" [ref=e288] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=e289]:
            - paragraph [ref=e290]:
              - button "Đối tác của Di Động Việt"
            - list [ref=e294]:
              - listitem [ref=e295]:
                - link "Đối tác" [ref=e296] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=e297]
              - listitem [ref=e298]:
                - link "Đối tác" [ref=e299] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=e300]
          - generic [ref=e301]:
            - paragraph [ref=e302]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=e306]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=e308]
              - list [ref=e309]:
                - listitem [ref=e310]:
                  - link "Tải ứng dụng" [ref=e311] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=e312]
                - listitem [ref=e313]:
                  - link "Tải ứng dụng" [ref=e314] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=e315]
      - generic [ref=e318]:
        - generic [ref=e319]:
          - paragraph [ref=e320]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=e321]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=e322]:
          - listitem [ref=e323]:
            - link "NCSC" [ref=e324] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=e325]
          - listitem [ref=e326]:
            - link "Bộ Công Thương" [ref=e327] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=e328]
          - listitem [ref=e329]:
            - link "DMCA" [ref=e330] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=e331]
    - button "Hỗ trợ" [ref=e334] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=e342]: Thanh toán Trả góp | Di Động Việt
```

# Test source

```ts
  145 | async function f13ExpandBanks(page: Page) {
  146 |     const more = page.locator('main').getByRole('button', { name: 'Xem thêm', exact: true });
  147 |     if (await more.isVisible()) await asmClick(more);
  148 | }
  149 | async function f13BankNames(page: Page) {
  150 |     const names = await page.locator('main button img').evaluateAll(elements => elements.map(el => el.getAttribute('alt') ?? ''));
  151 |     return names.filter(name => name && !/\(Trả góp\)|^(Visa|Mastercard|JCB|American Express|AMEX)$/i.test(name));
  152 | }
  153 | function f13RequestData(response: Response): Record<string, unknown> {
  154 |     try { return response.request().postDataJSON() as Record<string, unknown>; }
  155 |     catch { return {}; }
  156 | }
  157 | 
  158 | test('[DDV-THU-01] F13 – Gốc + Lãi gồm tiền lãi của đúng báo giá Home Credit', async ({ page }) => {
  159 |     const [cartRequest] = await Promise.all([
  160 |         page.waitForRequest(request => new URL(request.url()).pathname === '/api/fe/carts/add' && request.method() === 'POST'),
  161 |         f13Open(page, 'company'),
  162 |     ]);
  163 |     const seed = cartRequest.postDataJSON() as Record<string, unknown>;
  164 |     await asmClick(f13Logo(page, 'Home Credit'));
  165 |     await f13Select(page, 'Số tháng', 4);
  166 |     await f13Select(page, 'Trả trước', 20);
  167 |     expect(seed.productId, 'Lấy mã sản phẩm từ chính lần thêm giỏ qua giao diện').toBeTruthy();
  168 |     expect(seed.productVariantId, 'Lấy mã phiên bản sản phẩm từ chính lần thêm giỏ qua giao diện').toBeTruthy();
  169 |     const input = {
  170 |         price: asmMoney(await f13Row(page, 'Giá mua trả góp').innerText()),
  171 |         productIds: [String(seed.productId)], productVariantIds: [String(seed.productVariantId)],
  172 |     };
  173 |     // Chỉ gọi API tính báo giá, giống bước đối chiếu trong minh chứng đã ghi nhận.
  174 |     const response = await page.request.post('https://didongviet.vn/api/fe/installment/calculate-all', { data: input });
  175 |     const data: unknown = await response.json();
  176 |     const company = f13Objects(data).find(value => value.gatewayId === 11 && Array.isArray(value.plans));
  177 |     const plan = f13Objects(company?.plans).find(value => Number(value.tenor) === 4 && Number(value.prepaidPercent) === 20);
  178 |     await asmAttach(page, 'DDV-THU-01-live-plan', { status: response.status(), input, plan, data });
  179 |     expect(response.ok(), 'calculate-all phải trả dữ liệu thật thành công').toBe(true);
  180 |     expect(plan, 'Dữ liệu hiện tại phải có Home Credit / 4 tháng / trả trước 20%; thiếu gói là thay đổi dữ liệu, chưa đủ để kết luận lỗi chức năng').toBeTruthy();
  181 |     expect(Number(plan!.totalInterest), 'Gói đối chứng cần có lãi dương').toBeGreaterThan(0);
  182 |     await expect.poll(async () => asmMoney(await f13Row(page, 'Góp mỗi tháng').innerText())).toBe(Number(plan!.monthlyPayment));
  183 |     const shown = asmMoney(await f13Row(page, 'Gốc + Lãi').innerText());
  184 |     const expected = Number(plan!.loanAmount) + Number(plan!.totalInterest);
  185 |     await asmAttach(page, 'DDV-THU-01-breakdown', { shown, expected, plan });
  186 |     expect(shown, 'Gốc + Lãi phải bằng loanAmount + totalInterest của cùng gói').toBe(expected);
  187 | });
  188 | 
  189 | test('[DDV-THU-02] F13 – OnePay hiển thị American Express khi VietBank có gói AE', async ({ page }) => {
  190 |     await f13Open(page, 'credit');
  191 |     const banksPromise = page.waitForResponse(response => /\/api\/fe\/installment\/19\/banks$/.test(new URL(response.url()).pathname));
  192 |     await asmClick(f13Logo(page, 'OnePay (Trả góp)'));
  193 |     const response = await banksPromise;
  194 |     const data: unknown = await response.json();
  195 |     await f13ExpandBanks(page);
  196 |     await asmClick(f13Logo(page, 'VietBank'));
  197 |     const bank = f13Objects(data).find(value => value.bankCode === 'BFTVVNVX' && Array.isArray(value.cards));
  198 |     const amex = f13Objects(bank?.cards).find(value => value.type === 'AE' && Array.isArray(value.times));
  199 |     const cardButtons = page.locator('main button').filter({ has: page.getByRole('img', { name: /^(Visa|Mastercard|JCB|American Express|AMEX|AE)$/i }) });
  200 |     const shownNames = await cardButtons.getByRole('img').evaluateAll(elements => elements.map(el => el.getAttribute('alt')));
  201 |     await asmAttach(page, 'DDV-THU-02-card-selector', { status: response.status(), bank, amex, shownNames });
  202 |     expect(response.ok(), 'Danh sách OnePay phải tải thành công').toBe(true);
  203 |     expect(amex, 'Chỉ đánh giá thiếu AE khi phản hồi ngân hàng hiện tại thực sự cung cấp AE').toBeTruthy();
  204 |     expect((amex!.times as unknown[]).length, 'AE phải có các gói trả góp khả dụng').toBeGreaterThan(0);
  205 |     // Đối chứng: cùng ngân hàng và sản phẩm phải tính được báo giá cho thẻ Visa.
  206 |     const visaPromise = page.waitForResponse(response => /\/api\/fe\/installment\/19\/loan-calculator$/.test(new URL(response.url()).pathname)
  207 |         && f13RequestData(response).bankCode === 'BFTVVNVX');
  208 |     await asmClick(f13Logo(page, 'Visa'));
  209 |     const visaResponse = await visaPromise;
  210 |     await expect(f13Table(page)).toBeVisible();
  211 |     await asmAttach(page, 'DDV-THU-02-visa-control', { status: visaResponse.status(), data: await visaResponse.json() });
  212 |     expect(visaResponse.ok(), 'Visa đối chứng của chính VietBank phải tính được báo giá').toBe(true);
  213 |     expect(shownNames.some(name => /^(American Express|AMEX|AE)$/i.test(name ?? '')),
  214 |         'Bộ chọn thẻ phải cung cấp AE/American Express có trong dữ liệu VietBank').toBe(true);
  215 | });
  216 | 
  217 | test('[DDV-THU-03] F13 – Payoo giữ bộ chọn ngân hàng sau khi chọn ACB', async ({ page }) => {
  218 |     await f13Open(page, 'credit');
  219 |     await asmClick(f13Logo(page, 'Payoo (Trả góp)'));
  220 |     await expect(f13Logo(page, 'ACB')).toBeVisible();
  221 |     await expect(f13Logo(page, 'BIDV')).toBeVisible();
  222 |     const before = await f13BankNames(page);
  223 |     await asmAttach(page, 'DDV-THU-03-before', { banks: before });
  224 |     const quotePromise = page.waitForResponse(response => /\/api\/fe\/installment\/20\/payoo-quote$/.test(new URL(response.url()).pathname)
  225 |         && f13RequestData(response).bankCode === 'ACB');
  226 |     await asmClick(f13Logo(page, 'ACB'));
  227 |     const response = await quotePromise;
  228 |     const quote: unknown = await response.json();
  229 |     await expect(f13Table(page)).toBeVisible();
  230 |     const afterSelect = await f13BankNames(page);
  231 |     await asmAttach(page, 'DDV-THU-03-after-ACB', { banks: afterSelect, quote, status: response.status() });
  232 |     const search = page.getByPlaceholder('Tìm tên ngân hàng', { exact: true });
  233 |     await search.fill('BIDV');
  234 |     await asmAttach(page, 'DDV-THU-03-search-BIDV', { banks: await f13BankNames(page) });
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
> 245 |     expect(afterClear, 'Chọn ACB rồi xóa tìm kiếm phải tiếp tục cho phép chọn BIDV').toContain('BIDV');
      |                                                                                      ^ Error: Chọn ACB rồi xóa tìm kiếm phải tiếp tục cho phép chọn BIDV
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
```