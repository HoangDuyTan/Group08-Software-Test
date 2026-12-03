# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts >> [DDV-THU-07] [DDV_F14_029 mở rộng] F14 – Bộ chọn thanh toán giữ focus trong panel
- Location: tests\23130318_TranThiMinhThu_TestScripts\23130318_TranThiMinhThu_ASM09.spec.ts:502:5

# Error details

```
Error: Mở panel thanh toán phải chuyển focus vào panel

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: Tab không được đi tới nội dung nền khi panel đang mở

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: Đóng panel cần trả focus về nút mở

expect(locator).toBeFocused() failed

Locator:  locator('#payment-change-btn')
Expected: focused
Received: inactive
Timeout:  15000ms

Call log:
  - Đóng panel cần trả focus về nút mở locator('#payment-change-btn') with timeout 15000ms
  - waiting for locator('#payment-change-btn')
    33 × locator resolved to <button type="button" id="payment-change-btn" aria-label="Thay đổi phương thức thanh toán" class="flex w-full items-center gap-2 md:gap-3 cursor-pointer rounded-xl transition-colors hover:bg-gray-50 active:bg-gray-100">…</button>
       - unexpected value "inactive"

```

```yaml
- button "Thay đổi phương thức thanh toán":
  - img "Chuyển khoản ngân hàng"
  - text: Chuyển khoản ngân hàng Thay đổi
```

# Test source

```ts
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
> 535 |   await expect(page.locator('#payment-change-btn'), 'Đóng panel cần trả focus về nút mở').toBeFocused();
      |                                                                                           ^ Error: Đóng panel cần trả focus về nút mở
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
```