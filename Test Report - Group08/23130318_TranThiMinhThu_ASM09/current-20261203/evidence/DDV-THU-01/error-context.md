# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-01] F13 – Gốc + Lãi gồm tiền lãi của đúng báo giá Home Credit
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:158:5

# Error details

```
Error: Gốc + Lãi phải bằng loanAmount + totalInterest của cùng gói

expect(received).toBe(expected) // Object.is equality

Expected: 4373136
Received: 3992000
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
            - generic [ref=e100]: Trả góp qua công ty tài chính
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
            - paragraph [ref=e125]: Gói ưu đãi nổi bật
            - group [ref=e126]:
              - generic [ref=e128]:
                - group [ref=e129]:
                  - generic [ref=e130]:
                    - generic [ref=e131]:
                      - img "Home Credit" [ref=e133]
                      - generic [ref=e134]:
                        - generic [ref=e135]:
                          - text: Kỳ hạn
                          - generic [ref=e136]: 6 tháng
                        - generic [ref=e137]: Không lãi suất
                    - generic [ref=e138]:
                      - generic [ref=e139]:
                        - generic [ref=e140]: "Giá mua trả góp:"
                        - generic [ref=e141]: 4.990.000 đ
                      - generic [ref=e142]:
                        - generic [ref=e143]: "Trả trước:"
                        - generic [ref=e144]: 30% (1.497.000 đ)
                      - generic [ref=e145]:
                        - generic [ref=e146]: "Kỳ hạn:"
                        - generic [ref=e147]: 6 tháng
                      - generic [ref=e148]:
                        - generic [ref=e149]: "Lãi suất:"
                        - generic [ref=e150]: Không lãi suất
                      - generic [ref=e151]:
                        - generic [ref=e152]: "Góp mỗi tháng:"
                        - generic [ref=e153]: 582.167 đ
                      - generic [ref=e154]:
                        - generic [ref=e155]: "Phí thu hộ:"
                        - generic [ref=e156]: 0 đ
                      - generic [ref=e157]:
                        - generic [ref=e158]: "Chênh lệch:"
                        - generic [ref=e159]: 0đ
                      - generic [ref=e160]:
                        - generic [ref=e161]: "Tổng tiền:"
                        - generic [ref=e162]: 4.990.000 đ
                - group [ref=e163]:
                  - generic [ref=e164]:
                    - generic [ref=e165]:
                      - img "Home Credit" [ref=e167]
                      - generic [ref=e168]:
                        - generic [ref=e169]:
                          - text: Kỳ hạn
                          - generic [ref=e170]: 9 tháng
                        - generic [ref=e171]: Không lãi suất
                    - generic [ref=e172]:
                      - generic [ref=e173]:
                        - generic [ref=e174]: "Giá mua trả góp:"
                        - generic [ref=e175]: 4.990.000 đ
                      - generic [ref=e176]:
                        - generic [ref=e177]: "Trả trước:"
                        - generic [ref=e178]: 30% (1.497.000 đ)
                      - generic [ref=e179]:
                        - generic [ref=e180]: "Kỳ hạn:"
                        - generic [ref=e181]: 9 tháng
                      - generic [ref=e182]:
                        - generic [ref=e183]: "Lãi suất:"
                        - generic [ref=e184]: Không lãi suất
                      - generic [ref=e185]:
                        - generic [ref=e186]: "Góp mỗi tháng:"
                        - generic [ref=e187]: 388.111 đ
                      - generic [ref=e188]:
                        - generic [ref=e189]: "Phí thu hộ:"
                        - generic [ref=e190]: 0 đ
                      - generic [ref=e191]:
                        - generic [ref=e192]: "Chênh lệch:"
                        - generic [ref=e193]: 0đ
                      - generic [ref=e194]:
                        - generic [ref=e195]: "Tổng tiền:"
                        - generic [ref=e196]: 4.990.000 đ
                - group [ref=e197]:
                  - generic [ref=e198]:
                    - generic [ref=e199]:
                      - img "Home Credit" [ref=e201]
                      - generic [ref=e202]:
                        - generic [ref=e203]:
                          - text: Kỳ hạn
                          - generic [ref=e204]: 12 tháng
                        - generic [ref=e205]: Không lãi suất
                    - generic [ref=e206]:
                      - generic [ref=e207]:
                        - generic [ref=e208]: "Giá mua trả góp:"
                        - generic [ref=e209]: 4.990.000 đ
                      - generic [ref=e210]:
                        - generic [ref=e211]: "Trả trước:"
                        - generic [ref=e212]: 30% (1.497.000 đ)
                      - generic [ref=e213]:
                        - generic [ref=e214]: "Kỳ hạn:"
                        - generic [ref=e215]: 12 tháng
                      - generic [ref=e216]:
                        - generic [ref=e217]: "Lãi suất:"
                        - generic [ref=e218]: Không lãi suất
                      - generic [ref=e219]:
                        - generic [ref=e220]: "Góp mỗi tháng:"
                        - generic [ref=e221]: 291.083 đ
                      - generic [ref=e222]:
                        - generic [ref=e223]: "Phí thu hộ:"
                        - generic [ref=e224]: 0 đ
                      - generic [ref=e225]:
                        - generic [ref=e226]: "Chênh lệch:"
                        - generic [ref=e227]: 0đ
                      - generic [ref=e228]:
                        - generic [ref=e229]: "Tổng tiền:"
                        - generic [ref=e230]: 4.990.000 đ
                - group [ref=e231]:
                  - generic [ref=e232]:
                    - generic [ref=e233]:
                      - img "Samsung Finance+" [ref=e235]
                      - generic [ref=e236]:
                        - generic [ref=e237]:
                          - text: Kỳ hạn
                          - generic [ref=e238]: 6 tháng
                        - generic [ref=e239]: Không lãi suất
                    - generic [ref=e240]:
                      - generic [ref=e241]:
                        - generic [ref=e242]: "Giá mua trả góp:"
                        - generic [ref=e243]: 4.990.000 đ
                      - generic [ref=e244]:
                        - generic [ref=e245]: "Trả trước:"
                        - generic [ref=e246]: 30% (1.497.000 đ)
                      - generic [ref=e247]:
                        - generic [ref=e248]: "Kỳ hạn:"
                        - generic [ref=e249]: 6 tháng
                      - generic [ref=e250]:
                        - generic [ref=e251]: "Lãi suất:"
                        - generic [ref=e252]: Không lãi suất
                      - generic [ref=e253]:
                        - generic [ref=e254]: "Góp mỗi tháng:"
                        - generic [ref=e255]: 582.167 đ
                      - generic [ref=e256]:
                        - generic [ref=e257]: "Phí thu hộ:"
                        - generic [ref=e258]: 0 đ
                      - generic [ref=e259]:
                        - generic [ref=e260]: "Chênh lệch:"
                        - generic [ref=e261]: 0đ
                      - generic [ref=e262]:
                        - generic [ref=e263]: "Tổng tiền:"
                        - generic [ref=e264]: 4.990.002 đ
                - group [ref=e265]:
                  - generic [ref=e266]:
                    - generic [ref=e267]:
                      - img "Samsung Finance+" [ref=e269]
                      - generic [ref=e270]:
                        - generic [ref=e271]:
                          - text: Kỳ hạn
                          - generic [ref=e272]: 9 tháng
                        - generic [ref=e273]: Không lãi suất
                    - generic [ref=e274]:
                      - generic [ref=e275]:
                        - generic [ref=e276]: "Giá mua trả góp:"
                        - generic [ref=e277]: 4.990.000 đ
                      - generic [ref=e278]:
                        - generic [ref=e279]: "Trả trước:"
                        - generic [ref=e280]: 30% (1.497.000 đ)
                      - generic [ref=e281]:
                        - generic [ref=e282]: "Kỳ hạn:"
                        - generic [ref=e283]: 9 tháng
                      - generic [ref=e284]:
                        - generic [ref=e285]: "Lãi suất:"
                        - generic [ref=e286]: Không lãi suất
                      - generic [ref=e287]:
                        - generic [ref=e288]: "Góp mỗi tháng:"
                        - generic [ref=e289]: 388.112 đ
                      - generic [ref=e290]:
                        - generic [ref=e291]: "Phí thu hộ:"
                        - generic [ref=e292]: 0 đ
                      - generic [ref=e293]:
                        - generic [ref=e294]: "Chênh lệch:"
                        - generic [ref=e295]: 0đ
                      - generic [ref=e296]:
                        - generic [ref=e297]: "Tổng tiền:"
                        - generic [ref=e298]: 4.990.008 đ
                - group [ref=e299]:
                  - generic [ref=e300]:
                    - generic [ref=e301]:
                      - img "Samsung Finance+" [ref=e303]
                      - generic [ref=e304]:
                        - generic [ref=e305]:
                          - text: Kỳ hạn
                          - generic [ref=e306]: 12 tháng
                        - generic [ref=e307]: Không lãi suất
                    - generic [ref=e308]:
                      - generic [ref=e309]:
                        - generic [ref=e310]: "Giá mua trả góp:"
                        - generic [ref=e311]: 4.990.000 đ
                      - generic [ref=e312]:
                        - generic [ref=e313]: "Trả trước:"
                        - generic [ref=e314]: 30% (1.497.000 đ)
                      - generic [ref=e315]:
                        - generic [ref=e316]: "Kỳ hạn:"
                        - generic [ref=e317]: 12 tháng
                      - generic [ref=e318]:
                        - generic [ref=e319]: "Lãi suất:"
                        - generic [ref=e320]: Không lãi suất
                      - generic [ref=e321]:
                        - generic [ref=e322]: "Góp mỗi tháng:"
                        - generic [ref=e323]: 291.084 đ
                      - generic [ref=e324]:
                        - generic [ref=e325]: "Phí thu hộ:"
                        - generic [ref=e326]: 0 đ
                      - generic [ref=e327]:
                        - generic [ref=e328]: "Chênh lệch:"
                        - generic [ref=e329]: 0đ
                      - generic [ref=e330]:
                        - generic [ref=e331]: "Tổng tiền:"
                        - generic [ref=e332]: 4.990.008 đ
                - group [ref=e333]:
                  - generic [ref=e334]:
                    - generic [ref=e335]:
                      - img "Shinhan Finance" [ref=e337]
                      - generic [ref=e338]:
                        - generic [ref=e339]:
                          - text: Kỳ hạn
                          - generic [ref=e340]: 9 tháng
                        - generic [ref=e341]: Không lãi suất
                    - generic [ref=e342]:
                      - generic [ref=e343]:
                        - generic [ref=e344]: "Giá mua trả góp:"
                        - generic [ref=e345]: 4.990.000 đ
                      - generic [ref=e346]:
                        - generic [ref=e347]: "Trả trước:"
                        - generic [ref=e348]: 30% (1.497.000 đ)
                      - generic [ref=e349]:
                        - generic [ref=e350]: "Kỳ hạn:"
                        - generic [ref=e351]: 9 tháng
                      - generic [ref=e352]:
                        - generic [ref=e353]: "Lãi suất:"
                        - generic [ref=e354]: Không lãi suất
                      - generic [ref=e355]:
                        - generic [ref=e356]: "Góp mỗi tháng:"
                        - generic [ref=e357]: 388.111 đ
                      - generic [ref=e358]:
                        - generic [ref=e359]: "Phí thu hộ:"
                        - generic [ref=e360]: 0 đ
                      - generic [ref=e361]:
                        - generic [ref=e362]: "Chênh lệch:"
                        - generic [ref=e363]: 0đ
                      - generic [ref=e364]:
                        - generic [ref=e365]: "Tổng tiền:"
                        - generic [ref=e366]: 4.990.000 đ
                - group [ref=e367]:
                  - generic [ref=e368]:
                    - generic [ref=e369]:
                      - img "Shinhan Finance" [ref=e371]
                      - generic [ref=e372]:
                        - generic [ref=e373]:
                          - text: Kỳ hạn
                          - generic [ref=e374]: 12 tháng
                        - generic [ref=e375]: Không lãi suất
                    - generic [ref=e376]:
                      - generic [ref=e377]:
                        - generic [ref=e378]: "Giá mua trả góp:"
                        - generic [ref=e379]: 4.990.000 đ
                      - generic [ref=e380]:
                        - generic [ref=e381]: "Trả trước:"
                        - generic [ref=e382]: 30% (1.497.000 đ)
                      - generic [ref=e383]:
                        - generic [ref=e384]: "Kỳ hạn:"
                        - generic [ref=e385]: 12 tháng
                      - generic [ref=e386]:
                        - generic [ref=e387]: "Lãi suất:"
                        - generic [ref=e388]: Không lãi suất
                      - generic [ref=e389]:
                        - generic [ref=e390]: "Góp mỗi tháng:"
                        - generic [ref=e391]: 291.083 đ
                      - generic [ref=e392]:
                        - generic [ref=e393]: "Phí thu hộ:"
                        - generic [ref=e394]: 0 đ
                      - generic [ref=e395]:
                        - generic [ref=e396]: "Chênh lệch:"
                        - generic [ref=e397]: 0đ
                      - generic [ref=e398]:
                        - generic [ref=e399]: "Tổng tiền:"
                        - generic [ref=e400]: 4.990.000 đ
              - button "Xem mục tiếp theo" [ref=e402] [cursor=pointer]
          - generic [ref=e406]:
            - generic [ref=e407]:
              - paragraph [ref=e408]: Chọn công ty tài chính
              - generic [ref=e409]:
                - button [ref=e410] [cursor=pointer]:
                  - img "Home Credit" [ref=e411]
                - button [ref=e412] [cursor=pointer]:
                  - img "HD Saison" [ref=e413]
                - button [ref=e414] [cursor=pointer]:
                  - img "MCredit" [ref=e415]
                - button [ref=e416] [cursor=pointer]:
                  - img "Samsung Finance+" [ref=e417]
                - button [ref=e418] [cursor=pointer]:
                  - img "Shinhan Finance" [ref=e419]
            - generic [ref=e420]:
              - paragraph [ref=e421]: Bảng tính tham khảo, số tiền trả trước và hạn mức tuỳ thuộc vào hồ sơ được duyệt.
              - generic [ref=e422]:
                - generic [ref=e423]:
                  - generic [ref=e424]: Trả trước
                  - button "20%" [active] [ref=e425] [cursor=pointer]
                - generic [ref=e429]:
                  - generic [ref=e430]: Số tháng
                  - button "4 tháng" [ref=e431] [cursor=pointer]
            - table [ref=e436]:
              - rowgroup [ref=e437]:
                - row [ref=e438]:
                  - cell "Công ty" [ref=e439]
                  - cell [ref=e440]:
                    - img "Logo" [ref=e441]
                - row [ref=e442]:
                  - cell "Giá mua trả góp" [ref=e443]
                  - cell "4.990.000 đ" [ref=e444]
                - row [ref=e445]:
                  - cell "Trả trước" [ref=e446]
                  - cell "20% (998.000 đ)" [ref=e447]
                - row [ref=e448]:
                  - cell "Lãi suất" [ref=e449]
                  - cell "Lãi suất thấp" [ref=e450]
                - row [ref=e451]:
                  - cell "Giấy tờ cần có" [ref=e452]
                  - cell "CCCD" [ref=e453]
                - row [ref=e454]:
                  - cell "Góp mỗi tháng" [ref=e455]
                  - cell "1.126.267 đ" [ref=e456]
                - row [ref=e457]:
                  - cell "Gốc + Lãi" [ref=e458]
                  - cell "3.992.000 đ" [ref=e459]
                - row [ref=e460]:
                  - cell "Phí thu hộ" [ref=e461]
                  - cell "11.000 đ" [ref=e462]
                - row [ref=e463]:
                  - cell "Phí bảo hiểm" [ref=e464]
                  - cell "21.983 đ" [ref=e465]
                - row [ref=e466]:
                  - cell "Tổng tiền phải trả" [ref=e467]
                  - cell "5.503.070 đ" [ref=e468]
                - row [ref=e469]:
                  - cell "Chênh lệch" [ref=e470]
                  - cell "513.070 đ" [ref=e471]
            - button "Xác nhận trả góp" [ref=e472] [cursor=pointer]
    - contentinfo [ref=e473]:
      - generic [ref=e475]:
        - generic [ref=e477]:
          - paragraph [ref=e478]:
            - button "Về chúng tôi"
          - list [ref=e482]:
            - listitem [ref=e483]:
              - link "Giới thiệu về công ty" [ref=e484] [cursor=pointer]:
                - /url: /gioi-thieu.html
            - listitem [ref=e485]:
              - link "Liên hệ hợp tác kinh doanh (B2B)" [ref=e486] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep.html
            - listitem [ref=e487]:
              - link "Ưu đãi dành cho giáo dục" [ref=e488] [cursor=pointer]:
                - /url: /apple-giao-duc.html
            - listitem [ref=e489]:
              - link "Danh sách cửa hàng" [ref=e490] [cursor=pointer]:
                - /url: /cua-hang-gan-ban.html
            - listitem [ref=e491]:
              - link "Tuyển dụng mới nhất" [ref=e492] [cursor=pointer]:
                - /url: https://tuyendung.didongviet.vn/
            - listitem [ref=e493]:
              - link "Hướng dẫn mua hàng online" [ref=e494] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-mua-hang-online-tai-di-dong-viet/
            - listitem [ref=e495]:
              - link "Hướng dẫn mua hàng trả góp" [ref=e496] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e497]:
              - link "Hướng dẫn thanh toán VNPay" [ref=e498] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/huong-dan-thanh-toan-vnpay-tren-website-di-dong-viet/
        - generic [ref=e500]:
          - paragraph [ref=e501]:
            - button "Chính sách"
          - list [ref=e505]:
            - listitem [ref=e506]:
              - link "Chính sách bảo hành" [ref=e507] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh.html
            - listitem [ref=e508]:
              - link "Chính sách bán hàng" [ref=e509] [cursor=pointer]:
                - /url: /chinh-sach-ban-hang.html
            - listitem [ref=e510]:
              - link "Chính sách bảo mật" [ref=e511] [cursor=pointer]:
                - /url: /chinh-sach-bao-mat.html
            - listitem [ref=e512]:
              - link "Chính sách mua hàng trả góp" [ref=e513] [cursor=pointer]:
                - /url: /mua-hang-tra-gop.html
            - listitem [ref=e514]:
              - link "Chính sách hoàn thuế" [ref=e515] [cursor=pointer]:
                - /url: https://didongviet.vn/vat-refund.html
            - listitem [ref=e516]:
              - link "Chính sách D-Member" [ref=e517] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/nang-cap-chinh-sach-d-member/
            - listitem [ref=e518]:
              - link "Chính sách giao hàng" [ref=e519] [cursor=pointer]:
                - /url: https://didongviet.vn/dchannel/di-dong-viet-mien-phi-giao-hang-sieu-toc/
            - listitem [ref=e520]:
              - link "Trung tâm bảo hành Apple tại Việt Nam" [ref=e521] [cursor=pointer]:
                - /url: /trung-tam-bao-hanh-apple-tai-viet-nam.html
        - generic [ref=e522]:
          - generic [ref=e523]:
            - paragraph [ref=e524]:
              - button "Tổng đài hỗ trợ"
            - generic [ref=e528]:
              - generic [ref=e529]:
                - generic [ref=e530]: Mua ngay
                - generic [ref=e531]:
                  - link "1800.6018" [ref=e532] [cursor=pointer]:
                    - /url: tel:1800.6018
                  - generic [ref=e533]: (07:30 – 21:30)
              - generic [ref=e534]:
                - generic [ref=e535]: Bảo hành tại Di Động Việt
                - generic [ref=e536]:
                  - link "1800.6729" [ref=e537] [cursor=pointer]:
                    - /url: tel:1800.6729
                  - generic [ref=e538]: (08:00 – 21:00)
              - generic [ref=e539]:
                - generic [ref=e540]: Góp ý
                - generic [ref=e541]:
                  - link "1800.6306" [ref=e542] [cursor=pointer]:
                    - /url: tel:1800.6306
                  - generic [ref=e543]: (08:00 – 21:30)
          - generic [ref=e544]:
            - paragraph [ref=e545]:
              - button "Phương thức thanh toán"
            - list [ref=e549]:
              - listitem [ref=e550]:
                - img "Phương thức thanh toán" [ref=e551]
              - listitem [ref=e552]:
                - img "Phương thức thanh toán" [ref=e553]
              - listitem [ref=e554]:
                - img "Phương thức thanh toán" [ref=e555]
              - listitem [ref=e556]:
                - img "Phương thức thanh toán" [ref=e557]
              - listitem [ref=e558]:
                - img "Phương thức thanh toán" [ref=e559]
              - listitem [ref=e560]:
                - img "Phương thức thanh toán" [ref=e561]
              - listitem [ref=e562]:
                - link "Kim Ngân" [ref=e563] [cursor=pointer]:
                  - /url: https://didongviet.vn/dchannel/kimnganpay-kpay-tra-gop-di-dong-viet/
                  - img "Kim Ngân" [ref=e564]
        - generic [ref=e565]:
          - generic [ref=e566]:
            - paragraph [ref=e567]:
              - button "Kết nối với Di Động Việt"
            - list [ref=e571]:
              - listitem [ref=e572]:
                - link "Zalo" [ref=e573] [cursor=pointer]:
                  - /url: https://zalo.me/2858385037676592618
              - listitem [ref=e574]:
                - link "Facebook" [ref=e575] [cursor=pointer]:
                  - /url: https://www.facebook.com/didongviet/
              - listitem [ref=e576]:
                - link "Instagram" [ref=e577] [cursor=pointer]:
                  - /url: https://www.instagram.com/didongvietvn/
              - listitem [ref=e578]:
                - link "YouTube" [ref=e579] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCNNZS735ZP9lFpzRggHlBqQ
              - listitem [ref=e580]:
                - link "TikTok" [ref=e581] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@didongviet_official
          - generic [ref=e582]:
            - paragraph [ref=e583]:
              - button "Đối tác của Di Động Việt"
            - list [ref=e587]:
              - listitem [ref=e588]:
                - link "Đối tác" [ref=e589] [cursor=pointer]:
                  - /url: https://viendidong.com/
                  - img "Đối tác" [ref=e590]
              - listitem [ref=e591]:
                - link "Đối tác" [ref=e592] [cursor=pointer]:
                  - /url: /
                  - img "Đối tác" [ref=e593]
          - generic [ref=e594]:
            - paragraph [ref=e595]:
              - button "Tải ứng dụng nhận nhiều ưu đãi"
            - generic [ref=e599]:
              - img "Mã QR tải ứng dụng Di Động Việt" [ref=e601]
              - list [ref=e602]:
                - listitem [ref=e603]:
                  - link "Tải ứng dụng" [ref=e604] [cursor=pointer]:
                    - /url: https://apps.apple.com/us/app/id1601673953
                    - img "Tải ứng dụng" [ref=e605]
                - listitem [ref=e606]:
                  - link "Tải ứng dụng" [ref=e607] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.didongviet.loyalty
                    - img "Tải ứng dụng" [ref=e608]
      - generic [ref=e611]:
        - generic [ref=e612]:
          - paragraph [ref=e613]: "Công Ty Cổ phần Công Nghệ Di Động Việt - 77 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở Tài chính thành phố Hồ Chí Minh."
          - paragraph [ref=e614]: "MST: 0312193244. Đại diện theo pháp luật: Nguyễn Ngọc Đạt - Điện thoại: 1800.6018 (miễn phí) - Email: lienhe@didongviet.vn - Bản quyền thuộc về Di Động Việt."
        - list [ref=e615]:
          - listitem [ref=e616]:
            - link "NCSC" [ref=e617] [cursor=pointer]:
              - /url: https://tinnhiemmang.vn/danh-ba-tin-nhiem/didongvietvn-1637207046
              - img "NCSC" [ref=e618]
          - listitem [ref=e619]:
            - link "Bộ Công Thương" [ref=e620] [cursor=pointer]:
              - /url: http://online.gov.vn/nen-tang/c81604f6-5e12-43bd-b557-8e5db2f086f5
              - img "Bộ Công Thương" [ref=e621]
          - listitem [ref=e622]:
            - link "DMCA" [ref=e623] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=3fc62ff1-bd17-425f-8494-0cdeefb014bf&refurl=https://didongviet.vn
              - img "DMCA" [ref=e624]
    - button "Hỗ trợ" [ref=e627] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=e635]: Thanh toán Trả góp | Di Động Việt
```

# Test source

```ts
  86  |   const number = info.title.match(/\[DDV-THU-(\d{2})\]/)?.[1];
  87  |   if (number) info.annotations.push(
  88  |     { type: 'defect', description: `DDV-THU-${number}` },
  89  |     { type: 'related-testcase', description: `${relatedTestcases[number]} (mở rộng)` },
  90  |   );
  91  | });
  92  | test.afterEach(async ({ page, context }, info) => {
  93  |   await context.setOffline(false);
  94  |   if (info.status !== info.expectedStatus && !page.isClosed()) {
  95  |     await asmAttach(page, 'final-observation', { url: page.url(), text: await page.locator('body').innerText().catch(() => '') });
  96  |   }
  97  |   expect(asmBlockedWrites.get(context) ?? [], 'Ca kiểm thử đã cố gửi yêu cầu giao dịch cuối cùng ngoài phạm vi cho phép').toEqual([]);
  98  | });
  99  | 
  100 | 
  101 | // F13: viết theo minh chứng thực tế ngày 12/11/2026 trong ZIP bài nộp.
  102 | // Số tiền kỳ vọng lấy từ phản hồi hiện tại; không cố định theo giá trong ảnh cũ.
  103 | const f13Product = process.env.ASM09_INSTALLMENT_PRODUCT_URL ?? `${ASM_BASE}/dien-thoai/samsung-galaxy-a07-5g.html`;
  104 | 
  105 | function f13Logo(page: Page, name: string) {
  106 |     return page.locator('main button').filter({ has: page.getByRole('img', { name, exact: true }) });
  107 | }
  108 | function f13Table(page: Page) {
  109 |     return page.locator('main table').filter({ has: page.getByRole('cell', { name: 'Giá mua trả góp', exact: true }) });
  110 | }
  111 | function f13Row(page: Page, label: string) {
  112 |     return f13Table(page).getByRole('row').filter({ has: page.getByRole('cell', { name: label, exact: true }) });
  113 | }
  114 | function f13Objects(value: unknown): Record<string, unknown>[] {
  115 |     if (Array.isArray(value)) return value.flatMap(f13Objects);
  116 |     if (value && typeof value === 'object') {
  117 |         return [value as Record<string, unknown>, ...Object.values(value).flatMap(f13Objects)];
  118 |     }
  119 |     return [];
  120 | }
  121 | async function f13Open(page: Page, mode: 'company' | 'credit') {
  122 |     await asmOpenProduct(page, f13Product);
  123 |     const chooser = page.getByRole('dialog', { name: 'Chọn hình thức trả góp', exact: true });
  124 |     await asmClick(page.getByRole('button', { name: /^Trả góp 0%$/i }).first());
  125 |     await expect(chooser).toBeVisible();
  126 |     const name = mode === 'company' ? 'Trả góp qua công ty tài chính' : 'Trả góp qua thẻ tín dụng';
  127 |     await asmClick(chooser.getByRole('button').filter({ has: page.getByText(name, { exact: true }) }));
  128 |     await expect(page).toHaveURL(new RegExp(`/installment\\?method=${mode === 'company' ? 'OFFLINE' : 'ONLINE'}(?:&|$)`));
  129 |     if (mode === 'company') await expect(f13Table(page)).toBeVisible();
  130 |     else await expect(page.getByText('Chọn ngân hàng trả góp', { exact: true })).toBeVisible();
  131 | }
  132 | async function f13Select(page: Page, label: 'Số tháng' | 'Trả trước', value: number) {
  133 |     const trigger = page.getByText(label, { exact: true }).first().locator('xpath=..').getByRole('button');
  134 |     await asmClick(trigger);
  135 |     const id = await trigger.getAttribute('aria-controls');
  136 |     expect(id, `Không tìm thấy dropdown ${label}`).toBeTruthy();
  137 |     const popup = page.locator(`[id="${id}"]`);
  138 |     await expect(popup).toBeVisible();
  139 |     await asmClick(popup.getByRole('button', {
  140 |         name: label === 'Số tháng' ? new RegExp(`^${value} tháng$`) : new RegExp(`^${value}%\\s*\\(`),
  141 |     }));
  142 |     await expect(popup).toBeHidden();
  143 |     await expect(trigger).toHaveText(label === 'Số tháng' ? `${value} tháng` : `${value}%`);
  144 | }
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
> 186 |     expect(shown, 'Gốc + Lãi phải bằng loanAmount + totalInterest của cùng gói').toBe(expected);
      |                                                                                  ^ Error: Gốc + Lãi phải bằng loanAmount + totalInterest của cùng gói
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
```