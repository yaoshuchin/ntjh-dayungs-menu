(() => {
  const STORAGE_KEY = "ntjh_dayungs_orders_v1";
  const CLASS_COUNT = 20;

  const state = {
    activeCategory: "all",
    searchQuery: "",
    activeQuickFilter: null,
    cart: [],
    orders: loadOrders(),
    adminUnlocked: false,
    pendingAdminAction: null,
    editingOrderId: null
  };

  // DOM References
  const els = {
    categoryTabs: document.getElementById("categoryTabs"),
    menuContainer: document.getElementById("menuContainer"),
    resultSummary: document.getElementById("resultSummary"),
    searchInput: document.getElementById("searchInput"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    quickFilters: document.querySelectorAll(".filter-chip"),

    studentName: document.getElementById("studentName"),
    studentGrade: document.getElementById("studentGrade"),
    studentClass: document.getElementById("studentClass"),
    studentSeat: document.getElementById("studentSeat"),

    orderCategory: document.getElementById("orderCategory"),
    orderDrink: document.getElementById("orderDrink"),
    orderSize: document.getElementById("orderSize"),
    orderQty: document.getElementById("orderQty"),
    btnQtyMinus: document.getElementById("btnQtyMinus"),
    btnQtyPlus: document.getElementById("btnQtyPlus"),
    orderSweetness: document.getElementById("orderSweetness"),
    orderIce: document.getElementById("orderIce"),
    orderTopping: document.getElementById("orderTopping"),
    selectedPreview: document.getElementById("selectedPreview"),

    btnAddToCart: document.getElementById("btnAddToCart"),
    cartCount: document.getElementById("cartCount"),
    cartList: document.getElementById("cartList"),
    cartTotal: document.getElementById("cartTotal"),
    btnClearCart: document.getElementById("btnClearCart"),
    btnSubmitOrder: document.getElementById("btnSubmitOrder"),

    btnShowOriginal: document.getElementById("btnShowOriginal"),
    btnPrintMenu: document.getElementById("btnPrintMenu"),
    btnOpenRecords: document.getElementById("btnOpenRecords"),
    recordCountBadge: document.getElementById("recordCountBadge"),
    originalModal: document.getElementById("originalModal"),
    recordsModal: document.getElementById("recordsModal"),

    navTabs: document.querySelectorAll(".nav-tab"),
    pageViews: document.querySelectorAll(".page-view"),

    shareTargetUrl: document.getElementById("shareTargetUrl"),
    btnUpdateQr: document.getElementById("btnUpdateQr"),
    qrCodeImg: document.getElementById("qrCodeImg"),
    qrDisplayUrl: document.getElementById("qrDisplayUrl"),
    btnCopyUrl: document.getElementById("btnCopyUrl"),
    btnDownloadQr: document.getElementById("btnDownloadQr"),
    btnPrintQr: document.getElementById("btnPrintQr"),
    shortUrlInput: document.getElementById("shortUrlInput"),
    btnCopyShortUrl: document.getElementById("btnCopyShortUrl"),
    btnGenerateShortUrl: document.getElementById("btnGenerateShortUrl"),
    shortUrlStatus: document.getElementById("shortUrlStatus"),
    btnExportJsonBackup: document.getElementById("btnExportJsonBackup"),
    importJsonInput: document.getElementById("importJsonInput"),
    btnCopyBackupShort: document.getElementById("btnCopyBackupShort"),
    btnCopyBackupPrimary: document.getElementById("btnCopyBackupPrimary"),

    adminStatusBadge: document.getElementById("adminStatusBadge"),
    btnToggleAdminLock: document.getElementById("btnToggleAdminLock"),
    authModal: document.getElementById("authModal"),
    authForm: document.getElementById("authForm"),
    authPasswordInput: document.getElementById("authPasswordInput"),
    authErrorMsg: document.getElementById("authErrorMsg"),

    editOrderModal: document.getElementById("editOrderModal"),
    editOrderForm: document.getElementById("editOrderForm"),
    editStudentName: document.getElementById("editStudentName"),
    editStudentGrade: document.getElementById("editStudentGrade"),
    editStudentClass: document.getElementById("editStudentClass"),
    editStudentSeat: document.getElementById("editStudentSeat"),
    editOrderItemsContainer: document.getElementById("editOrderItemsContainer"),

    filterRecordGrade: document.getElementById("filterRecordGrade"),
    filterRecordClass: document.getElementById("filterRecordClass"),
    recordsStats: document.getElementById("recordsStats"),
    recordsTbody: document.getElementById("recordsTbody"),
    btnPrintRecords: document.getElementById("btnPrintRecords"),
    btnCopySummary: document.getElementById("btnCopySummary"),
    btnExportCsv: document.getElementById("btnExportCsv"),
    btnExportJsonFromModal: document.getElementById("btnExportJsonFromModal"),
    btnClearAllRecords: document.getElementById("btnClearAllRecords"),
    toast: document.getElementById("toast")
  };

  function init() {
    populateClassSelects();
    populateToppings();
    populateOrderCategorySelect();
    renderCategoryTabs();
    renderMenu();
    syncOrderDrinks();
    renderCart();
    updateRecordBadge();
    initSharePage();
    bindEvents();
  }

  function loadOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveOrders() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.orders));
    updateRecordBadge();
  }

  function populateClassSelects() {
    for (let i = 1; i <= CLASS_COUNT; i++) {
      const label = `${i}班`;
      els.studentClass.appendChild(new Option(label, label));
      els.filterRecordClass.appendChild(new Option(label, label));
      els.editStudentClass.appendChild(new Option(label, label));
    }
  }

  function populateToppings() {
    window.MENU_META.toppings.forEach((t) => {
      els.orderTopping.appendChild(new Option(t, t));
    });
  }

  function populateOrderCategorySelect() {
    els.orderCategory.innerHTML = "";
    window.MENU_CATEGORIES.forEach((cat) => {
      els.orderCategory.appendChild(new Option(cat.name, cat.id));
    });
  }

  function renderCategoryTabs() {
    els.categoryTabs.innerHTML = "";
    const allBtn = createTabButton("all", "全部飲品");
    els.categoryTabs.appendChild(allBtn);

    window.MENU_CATEGORIES.forEach((cat) => {
      els.categoryTabs.appendChild(createTabButton(cat.id, cat.name));
    });
  }

  function createTabButton(id, label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-tab ${state.activeCategory === id ? "active" : ""}`;
    btn.textContent = label;
    btn.addEventListener("click", () => {
      state.activeCategory = id;
      renderCategoryTabs();
      renderMenu();
    });
    return btn;
  }

  function matchesQuickFilter(cat, item) {
    if (!state.activeQuickFilter) return true;
    switch (state.activeQuickFilter) {
      case "recommended":
        return item.tags.includes("店長推薦");
      case "caffeine-free":
        return item.variants.every((v) => v.caffeine === "none");
      case "new":
        return item.tags.includes("NEW");
      case "hot-ok":
        return cat.id === "winter" || item.tags.includes("冷熱皆宜");
      default:
        return true;
    }
  }

  function matchesSearch(cat, item) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      cat.name,
      cat.subtitle,
      item.name,
      ...item.tags
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getTagClass(tag) {
    if (tag === "店長推薦") return "tag tag-rec";
    if (tag === "NEW") return "tag tag-new";
    if (tag === "甜度固定") return "tag tag-fixed";
    if (tag.includes("蜂蜜")) return "tag tag-honey";
    if (tag.includes("蘆薈")) return "tag tag-aloe";
    return "tag";
  }

  function formatTagLabel(tag) {
    if (tag === "店長推薦") return "💎 店長推薦";
    if (tag === "甜度固定") return "🔒 甜度固定";
    if (tag === "100%蜂蜜") return "🍯 100%蜂蜜";
    return tag;
  }

  function renderMenu() {
    els.menuContainer.innerHTML = "";
    let totalShown = 0;

    const categoriesToRender = window.MENU_CATEGORIES.filter(
      (cat) => state.activeCategory === "all" || cat.id === state.activeCategory
    );

    categoriesToRender.forEach((cat) => {
      const filteredItems = cat.items.filter(
        (item) => matchesQuickFilter(cat, item) && matchesSearch(cat, item)
      );
      if (filteredItems.length === 0) return;
      totalShown += filteredItems.length;

      const block = document.createElement("article");
      block.className = "category-block";

      const header = document.createElement("div");
      header.className = "category-header";
      header.style.background = cat.color;
      header.innerHTML = `
        <h2>${escapeHtml(cat.name)} <span class="category-subtitle">${escapeHtml(cat.subtitle)}</span></h2>
        <span class="category-subtitle">${filteredItems.length} 項</span>
      `;
      block.appendChild(header);

      if (cat.note) {
        const noteEl = document.createElement("div");
        noteEl.className = "category-note";
        noteEl.textContent = `※ ${cat.note}`;
        block.appendChild(noteEl);
      }

      const grid = document.createElement("div");
      grid.className = "drinks-grid";

      filteredItems.forEach((item) => {
        const card = document.createElement("div");
        card.className = "drink-card";

        const tagsHtml = item.tags
          .map((t) => `<span class="${getTagClass(t)}">${escapeHtml(formatTagLabel(t))}</span>`)
          .join("");

        const variantsHtml = item.variants
          .map((v, idx) => {
            const dotClass = `dot dot-${v.caffeine}`;
            const nutrition =
              v.sugar !== null && v.cal !== null
                ? `糖 ${v.sugar}g / ${v.cal}大卡`
                : "依原裝標示";
            return `
              <div class="variant-row">
                <div class="variant-left">
                  <span class="${dotClass}" title="${window.MENU_META.caffeineLegend[v.caffeine].label}"></span>
                  <span class="variant-size">${escapeHtml(v.size)}</span>
                  <span class="variant-nutrition">${nutrition}</span>
                </div>
                <div class="variant-right">
                  <span class="variant-price">$${v.price}</span>
                  <button type="button" class="btn-pick" data-cat="${cat.id}" data-item="${item.id}" data-vidx="${idx}">
                    點選
                  </button>
                </div>
              </div>
            `;
          })
          .join("");

        card.innerHTML = `
          <div>
            <div class="drink-top">
              <h3 class="drink-name">${escapeHtml(item.name)}</h3>
            </div>
            ${tagsHtml ? `<div class="drink-tags">${tagsHtml}</div>` : ""}
          </div>
          <div class="variants-list">${variantsHtml}</div>
        `;
        grid.appendChild(card);
      });

      block.appendChild(grid);
      els.menuContainer.appendChild(block);
    });

    if (totalShown === 0) {
      els.menuContainer.innerHTML = `
        <div class="toolbar-card" style="text-align:center; padding:32px;">
          <p style="margin:0 0 8px; font-weight:700;">找不到符合條件的飲品</p>
          <p style="margin:0; color:var(--text-muted); font-size:0.9rem;">請嘗試清除搜尋關鍵字或切換其他分類。</p>
        </div>
      `;
    }

    els.resultSummary.textContent = `目前顯示 ${totalShown} 項飲品`;
  }

  function findDrink(catId, itemId) {
    const cat = window.MENU_CATEGORIES.find((c) => c.id === catId);
    if (!cat) return null;
    const item = cat.items.find((i) => i.id === itemId);
    return item ? { cat, item } : null;
  }

  function syncOrderDrinks(preferredItemId = null, preferredVariantIdx = 0) {
    const catId = els.orderCategory.value;
    const cat = window.MENU_CATEGORIES.find((c) => c.id === catId) || window.MENU_CATEGORIES[0];
    els.orderDrink.innerHTML = "";
    cat.items.forEach((item) => {
      els.orderDrink.appendChild(new Option(item.name, item.id));
    });
    if (preferredItemId) {
      els.orderDrink.value = preferredItemId;
    }
    syncOrderSizes(preferredVariantIdx);
  }

  function syncOrderSizes(preferredVariantIdx = 0) {
    const found = findDrink(els.orderCategory.value, els.orderDrink.value);
    if (!found) return;
    const { cat, item } = found;

    els.orderSize.innerHTML = "";
    item.variants.forEach((v, idx) => {
      els.orderSize.appendChild(new Option(`${v.size} ($${v.price})`, String(idx)));
    });
    if (item.variants[preferredVariantIdx]) {
      els.orderSize.value = String(preferredVariantIdx);
    }

    // 甜度固定鎖定處理
    const isFixedSweet = item.tags.includes("甜度固定") || cat.id === "bottled";
    if (isFixedSweet) {
      if (!Array.from(els.orderSweetness.options).some((o) => o.value === "甜度固定")) {
        els.orderSweetness.add(new Option("甜度固定", "甜度固定"), 0);
      }
      els.orderSweetness.value = "甜度固定";
      els.orderSweetness.disabled = true;
    } else {
      const fixedOpt = Array.from(els.orderSweetness.options).find((o) => o.value === "甜度固定");
      if (fixedOpt) fixedOpt.remove();
      els.orderSweetness.disabled = false;
      if (!els.orderSweetness.value) els.orderSweetness.value = "7分糖";
    }

    updateSelectedPreview();
  }

  function updateSelectedPreview() {
    const found = findDrink(els.orderCategory.value, els.orderDrink.value);
    if (!found) return;
    const vIdx = Number(els.orderSize.value) || 0;
    const v = found.item.variants[vIdx] || found.item.variants[0];
    const qty = Math.max(1, Number(els.orderQty.value) || 1);
    const subtotal = v.price * qty;
    const nutrition =
      v.sugar !== null && v.cal !== null ? `糖 ${v.sugar}g｜${v.cal} 大卡` : "瓶裝規格";

    els.selectedPreview.innerHTML = `
      <div>
        <div>${escapeHtml(found.item.name)}（${escapeHtml(v.size)}）</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${nutrition}</div>
      </div>
      <strong>$${v.price} × ${qty} = $${subtotal}</strong>
    `;
  }

  function buildCurrentDrinkEntry() {
    const found = findDrink(els.orderCategory.value, els.orderDrink.value);
    if (!found) return null;
    const vIdx = Number(els.orderSize.value) || 0;
    const v = found.item.variants[vIdx] || found.item.variants[0];
    const qty = Math.max(1, Math.min(99, Number(els.orderQty.value) || 1));

    return {
      catName: found.cat.name,
      drinkName: found.item.name,
      size: v.size,
      unitPrice: v.price,
      qty,
      sweetness: els.orderSweetness.value,
      ice: els.orderIce.value,
      topping: els.orderTopping.value
    };
  }

  function addCurrentToCart() {
    const entry = buildCurrentDrinkEntry();
    if (!entry) return;
    state.cart.push(entry);
    renderCart();
    showToast(`已加入：${entry.drinkName} × ${entry.qty}`);
  }

  function renderCart() {
    const totalCups = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const totalAmount = state.cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    els.cartCount.textContent = String(totalCups);
    els.cartTotal.textContent = `$${totalAmount}`;
    els.btnClearCart.hidden = state.cart.length === 0;

    if (state.cart.length === 0) {
      els.cartList.innerHTML =
        '<p class="empty-hint">尚未加入明細；可直接選擇飲料後按「確認送出訂購單」。</p>';
      return;
    }

    els.cartList.innerHTML = state.cart
      .map((item, idx) => {
        const opts = [item.size, item.sweetness, item.ice, item.topping ? `加${item.topping}` : ""]
          .filter(Boolean)
          .join("・");
        return `
          <div class="cart-item">
            <div class="cart-item-info">
              <strong>${escapeHtml(item.drinkName)} × ${item.qty}</strong>
              <span class="cart-item-meta">${escapeHtml(opts)}</span>
            </div>
            <div class="cart-item-right">
              <span class="cart-item-price">$${item.unitPrice * item.qty}</span>
              <button type="button" class="btn-remove" data-remove-idx="${idx}" aria-label="移除">✕</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function validateStudentInfo() {
    const name = els.studentName.value.trim();
    const grade = els.studentGrade.value;
    const cls = els.studentClass.value;
    const seat = els.studentSeat.value.trim();

    if (!name) {
      showToast("請輸入學生姓名");
      els.studentName.focus();
      return null;
    }
    if (!grade) {
      showToast("請選擇年級");
      els.studentGrade.focus();
      return null;
    }
    if (!cls) {
      showToast("請選擇班級");
      els.studentClass.focus();
      return null;
    }
    if (!seat || Number(seat) < 1 || Number(seat) > 50) {
      showToast("請輸入正確的座號 (1~50)");
      els.studentSeat.focus();
      return null;
    }

    return { name, grade, cls, seat: Number(seat) };
  }

  function submitOrder() {
    const student = validateStudentInfo();
    if (!student) return;

    // 若購物車是空的，直接以目前表單選擇的飲料與數量送出
    const items = state.cart.length > 0 ? [...state.cart] : [buildCurrentDrinkEntry()].filter(Boolean);
    if (items.length === 0) {
      showToast("請先選擇飲料種類與數量");
      return;
    }

    const totalCups = items.reduce((s, i) => s + i.qty, 0);
    const totalAmount = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);

    const orderRecord = {
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toLocaleString("zh-TW", { hour12: false }),
      student,
      items,
      totalCups,
      totalAmount
    };

    state.orders.unshift(orderRecord);
    saveOrders();
    state.cart = [];
    renderCart();
    els.orderQty.value = "1";
    updateSelectedPreview();

    showToast(`訂購成功！${student.grade}${student.cls} ${student.seat}號 ${student.name}（共 ${totalCups} 杯 $${totalAmount}）`);
  }

  function updateRecordBadge() {
    els.recordCountBadge.textContent = String(state.orders.length);
  }

  function getFilteredOrders() {
    const g = els.filterRecordGrade.value;
    const c = els.filterRecordClass.value;
    return state.orders.filter((o) => {
      if (g !== "all" && o.student.grade !== g) return false;
      if (c !== "all" && o.student.cls !== c) return false;
      return true;
    });
  }

  function renderRecordsModal() {
    const list = getFilteredOrders();
    const sumCups = list.reduce((s, o) => s + o.totalCups, 0);
    const sumMoney = list.reduce((s, o) => s + o.totalAmount, 0);
    els.recordsStats.textContent = `篩選結果：共 ${list.length} 筆訂單 ｜ 總計 ${sumCups} 杯 ｜ 總金額 $${sumMoney}`;

    if (list.length === 0) {
      els.recordsTbody.innerHTML =
        '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">目前尚無訂購紀錄</td></tr>';
      return;
    }

    els.recordsTbody.innerHTML = list
      .map((o) => {
        const itemsText = o.items
          .map((i) => {
            const top = i.topping ? `+${i.topping}` : "";
            return `${i.drinkName}(${i.size}/${i.sweetness}/${i.ice}${top}) ×${i.qty}`;
          })
          .join("<br>");

        return `
          <tr>
            <td>${escapeHtml(o.createdAt)}</td>
            <td>${escapeHtml(o.student.grade)} ${escapeHtml(o.student.cls)} ${o.student.seat}號</td>
            <td><strong>${escapeHtml(o.student.name)}</strong></td>
            <td>${itemsText}</td>
            <td>${o.totalCups}</td>
            <td><strong>$${o.totalAmount}</strong></td>
            <td class="no-print">
              <div class="row-actions">
                <button type="button" class="btn-edit" data-edit-order="${o.id}" title="修正此筆">✏️ 修正</button>
                <button type="button" class="btn-remove" data-del-order="${o.id}" title="刪除此筆">✕</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function exportOrdersCsv() {
    const list = getFilteredOrders();
    if (list.length === 0) {
      showToast("沒有可匯出的訂單資料");
      return;
    }

    const headers = ["訂單時間", "學校", "年級", "班級", "座號", "學生姓名", "飲料種類", "規格", "甜度", "冰量", "加料", "數量", "單價", "小計"];
    const rows = [headers];

    list.forEach((o) => {
      o.items.forEach((i) => {
        rows.push([
          o.createdAt,
          "南投國中",
          o.student.grade,
          o.student.cls,
          o.student.seat,
          o.student.name,
          i.drinkName,
          i.size,
          i.sweetness,
          i.ice,
          i.topping || "無",
          i.qty,
          i.unitPrice,
          i.unitPrice * i.qty
        ]);
      });
    });

    const csvContent =
      "\uFEFF" +
      rows
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `南投國中_大苑子訂購單_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已匯出 CSV 訂購單");
  }

  function copySummaryText() {
    const list = getFilteredOrders();
    if (list.length === 0) {
      showToast("沒有可複製的訂單資料");
      return;
    }

    const lines = ["【南投國中 × 大苑子訂購統計】"];
    let totalCups = 0;
    let totalMoney = 0;

    list.forEach((o, idx) => {
      totalCups += o.totalCups;
      totalMoney += o.totalAmount;
      const drinks = o.items
        .map((i) => `${i.drinkName}(${i.size}/${i.sweetness}/${i.ice}${i.topping ? `+${i.topping}` : ""})×${i.qty}`)
        .join("、");
      lines.push(`${idx + 1}. ${o.student.grade}${o.student.cls} ${o.student.seat}號 ${o.student.name}：${drinks}（$${o.totalAmount}）`);
    });
    lines.push(`--- 總計：${totalCups} 杯 / $${totalMoney} ---`);

    navigator.clipboard?.writeText(lines.join("\n")).then(
      () => showToast("已複製訂購文字統計到剪貼簿"),
      () => showToast("瀏覽器不支援自動複製，請使用匯出 CSV")
    );
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      els.btnClearSearch.hidden = !state.searchQuery;
      renderMenu();
    });

    els.btnClearSearch.addEventListener("click", () => {
      els.searchInput.value = "";
      state.searchQuery = "";
      els.btnClearSearch.hidden = true;
      renderMenu();
    });

    els.quickFilters.forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.dataset.filter;
        state.activeQuickFilter = state.activeQuickFilter === key ? null : key;
        els.quickFilters.forEach((c) =>
          c.classList.toggle("active", c.dataset.filter === state.activeQuickFilter)
        );
        renderMenu();
      });
    });

    // 點選價目表卡片上的「點選」按鈕 -> 帶入右側訂購表單
    els.menuContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-pick");
      if (!btn) return;
      const { cat, item, vidx } = btn.dataset;
      els.orderCategory.value = cat;
      syncOrderDrinks(item, Number(vidx) || 0);
      document.getElementById("orderPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast("已帶入訂購單，請確認學生資料與數量");
    });

    els.orderCategory.addEventListener("change", () => syncOrderDrinks());
    els.orderDrink.addEventListener("change", () => syncOrderSizes());
    els.orderSize.addEventListener("change", updateSelectedPreview);
    els.orderQty.addEventListener("input", updateSelectedPreview);

    els.btnQtyMinus.addEventListener("click", () => {
      const cur = Number(els.orderQty.value) || 1;
      if (cur > 1) {
        els.orderQty.value = String(cur - 1);
        updateSelectedPreview();
      }
    });

    els.btnQtyPlus.addEventListener("click", () => {
      const cur = Number(els.orderQty.value) || 1;
      if (cur < 99) {
        els.orderQty.value = String(cur + 1);
        updateSelectedPreview();
      }
    });

    els.btnAddToCart.addEventListener("click", addCurrentToCart);
    els.btnClearCart.addEventListener("click", () => {
      state.cart = [];
      renderCart();
    });

    els.cartList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-idx]");
      if (!btn) return;
      state.cart.splice(Number(btn.dataset.removeIdx), 1);
      renderCart();
    });

    els.btnSubmitOrder.addEventListener("click", submitOrder);

    // Modals
    els.btnShowOriginal.addEventListener("click", () => {
      els.originalModal.hidden = false;
    });
    els.btnOpenRecords.addEventListener("click", () => {
      renderRecordsModal();
      els.recordsModal.hidden = false;
    });
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById(el.dataset.closeModal).hidden = true;
      });
    });

    els.filterRecordGrade.addEventListener("change", renderRecordsModal);
    els.filterRecordClass.addEventListener("change", renderRecordsModal);
    els.btnExportCsv.addEventListener("click", exportOrdersCsv);
    els.btnCopySummary.addEventListener("click", copySummaryText);
    els.btnExportJsonBackup.addEventListener("click", exportOrdersJson);
    els.btnExportJsonFromModal.addEventListener("click", exportOrdersJson);
    els.importJsonInput.addEventListener("change", handleImportJson);

    // Print handlers
    els.btnPrintMenu.addEventListener("click", () => {
      switchPage("order-page");
      document.body.classList.remove("printing-records", "printing-qr");
      window.print();
    });

    els.btnPrintRecords.addEventListener("click", () => {
      document.body.classList.remove("printing-qr");
      document.body.classList.add("printing-records");
      window.print();
    });

    els.btnPrintQr.addEventListener("click", () => {
      document.body.classList.remove("printing-records");
      document.body.classList.add("printing-qr");
      window.print();
    });

    window.addEventListener("afterprint", () => {
      document.body.classList.remove("printing-records", "printing-qr");
    });

    // Main Page Tab Switching
    els.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchPage(tab.dataset.page));
    });

    // Share / QR / Short URL
    els.btnUpdateQr.addEventListener("click", () => updateQrCode(els.shareTargetUrl.value));
    els.btnCopyUrl.addEventListener("click", () => copyText(els.shareTargetUrl.value, "已複製目標網址"));
    els.btnCopyShortUrl.addEventListener("click", () => {
      if (!els.shortUrlInput.value) {
        showToast("請先產生縮網址");
        return;
      }
      copyText(els.shortUrlInput.value, "已複製縮網址");
    });
    els.btnGenerateShortUrl.addEventListener("click", generateShortUrl);
    els.btnDownloadQr.addEventListener("click", downloadQrImage);
    els.btnCopyBackupShort.addEventListener("click", () =>
      copyText(document.getElementById("backupShortUrlText").textContent, "已複製備用縮網址")
    );
    els.btnCopyBackupPrimary.addEventListener("click", () =>
      copyText(document.getElementById("backupPrimaryUrl").textContent, "已複製備用主站網址")
    );

    els.btnToggleAdminLock.addEventListener("click", () => {
      if (state.adminUnlocked) {
        state.adminUnlocked = false;
        updateAdminStatusUi();
        showToast("已重新鎖定管理權限");
      } else {
        requireAdmin(() => {
          showToast("已驗證管理權限");
        });
      }
    });

    els.authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = els.authPasswordInput.value.trim();
      if (btoa(val) === "MDQ5") {
        state.adminUnlocked = true;
        els.authModal.hidden = true;
        els.authPasswordInput.value = "";
        els.authErrorMsg.hidden = true;
        updateAdminStatusUi();
        const cb = state.pendingAdminAction;
        state.pendingAdminAction = null;
        if (typeof cb === "function") cb();
      } else {
        els.authErrorMsg.hidden = false;
        els.authPasswordInput.focus();
      }
    });

    els.editOrderForm.addEventListener("submit", saveEditedOrder);

    els.btnClearAllRecords.addEventListener("click", () => {
      if (state.orders.length === 0) {
        showToast("目前尚無訂購紀錄可清除");
        return;
      }
      requirePasswordAlways(() => {
        if (confirm("確定要清除全部南投國中訂購紀錄嗎？此動作無法復原。")) {
          state.orders = [];
          saveOrders();
          renderRecordsModal();
          showToast("已清除全部訂購紀錄");
        }
      });
    });

    els.recordsTbody.addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-del-order]");
      if (delBtn) {
        const id = delBtn.dataset.delOrder;
        requireAdmin(() => {
          if (confirm("確定要刪除此筆訂購紀錄嗎？")) {
            state.orders = state.orders.filter((o) => o.id !== id);
            saveOrders();
            renderRecordsModal();
            showToast("已刪除該筆訂購紀錄");
          }
        });
        return;
      }

      const editBtn = e.target.closest("[data-edit-order]");
      if (editBtn) {
        const id = editBtn.dataset.editOrder;
        requireAdmin(() => openEditOrderModal(id));
      }
    });
  }

  function requireAdmin(callback) {
    if (state.adminUnlocked) {
      callback();
      return;
    }
    requirePasswordAlways(callback);
  }

  function requirePasswordAlways(callback) {
    state.pendingAdminAction = callback;
    els.authPasswordInput.value = "";
    els.authErrorMsg.hidden = true;
    els.authModal.hidden = false;
    setTimeout(() => els.authPasswordInput.focus(), 50);
  }

  function updateAdminStatusUi() {
    if (state.adminUnlocked) {
      els.adminStatusBadge.textContent = "🔓 已驗證";
      els.adminStatusBadge.className = "admin-badge unlocked";
      els.btnToggleAdminLock.textContent = "重新鎖定";
    } else {
      els.adminStatusBadge.textContent = "🔒 僅供檢視（修正／刪除需驗證）";
      els.adminStatusBadge.className = "admin-badge locked";
      els.btnToggleAdminLock.textContent = "解鎖管理";
    }
  }

  function openEditOrderModal(orderId) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;
    state.editingOrderId = orderId;
    els.editStudentName.value = order.student.name;
    els.editStudentGrade.value = order.student.grade;
    els.editStudentClass.value = order.student.cls;
    els.editStudentSeat.value = order.student.seat;

    renderEditOrderItems(order.items);
    els.editOrderModal.hidden = false;
  }

  function renderEditOrderItems(items) {
    const sweetOpts = ["7分糖", "5分糖", "3分糖", "無糖", "甜度固定"];
    const iceOpts = ["少冰", "多冰", "去冰", "熱飲"];
    const toppingOpts = ["", ...window.MENU_META.toppings];

    els.editOrderItemsContainer.innerHTML = items
      .map((item, idx) => {
        const sweetSelect = sweetOpts
          .map((s) => `<option value="${s}" ${item.sweetness === s ? "selected" : ""}>${s}</option>`)
          .join("");
        const iceSelect = iceOpts
          .map((ic) => `<option value="${ic}" ${item.ice === ic ? "selected" : ""}>${ic}</option>`)
          .join("");
        const topSelect = toppingOpts
          .map(
            (t) =>
              `<option value="${t}" ${item.topping === t ? "selected" : ""}>${t ? `加${t}` : "不加料"}</option>`
          )
          .join("");

        return `
          <div class="edit-item-row" data-edit-idx="${idx}">
            <div class="edit-item-top">
              <span>${escapeHtml(item.drinkName)}（${escapeHtml(item.size)}・$${item.unitPrice}）</span>
              ${
                items.length > 1
                  ? `<button type="button" class="btn-remove" data-remove-edit-item="${idx}" title="移除此杯">✕</button>`
                  : ""
              }
            </div>
            <div class="edit-item-fields">
              <select class="edit-sweet">${sweetSelect}</select>
              <select class="edit-ice">${iceSelect}</select>
              <select class="edit-topping">${topSelect}</select>
              <input type="number" class="edit-qty" min="1" max="99" value="${item.qty}" />
            </div>
          </div>
        `;
      })
      .join("");

    els.editOrderItemsContainer.querySelectorAll("[data-remove-edit-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const order = state.orders.find((o) => o.id === state.editingOrderId);
        if (!order || order.items.length <= 1) return;
        const idx = Number(btn.dataset.removeEditItem);
        const clone = order.items.map((it) => ({ ...it }));
        clone.splice(idx, 1);
        order.items = clone;
        renderEditOrderItems(order.items);
      });
    });
  }

  function saveEditedOrder(e) {
    e.preventDefault();
    const order = state.orders.find((o) => o.id === state.editingOrderId);
    if (!order) return;

    const name = els.editStudentName.value.trim();
    const grade = els.editStudentGrade.value;
    const cls = els.editStudentClass.value;
    const seat = Number(els.editStudentSeat.value);

    if (!name || !grade || !cls || !seat || seat < 1 || seat > 50) {
      showToast("請確認學生資料填寫完整");
      return;
    }

    const rows = els.editOrderItemsContainer.querySelectorAll(".edit-item-row");
    rows.forEach((row, idx) => {
      if (!order.items[idx]) return;
      order.items[idx].sweetness = row.querySelector(".edit-sweet").value;
      order.items[idx].ice = row.querySelector(".edit-ice").value;
      order.items[idx].topping = row.querySelector(".edit-topping").value;
      order.items[idx].qty = Math.max(1, Math.min(99, Number(row.querySelector(".edit-qty").value) || 1));
    });

    order.student = { name, grade, cls, seat };
    order.totalCups = order.items.reduce((s, i) => s + i.qty, 0);
    order.totalAmount = order.items.reduce((s, i) => s + i.unitPrice * i.qty, 0);

    saveOrders();
    renderRecordsModal();
    els.editOrderModal.hidden = true;
    showToast(`已更新 ${grade}${cls} ${seat}號 ${name} 的訂購資料`);
  }

  function switchPage(pageId) {
    els.navTabs.forEach((t) => t.classList.toggle("active", t.dataset.page === pageId));
    els.pageViews.forEach((p) => {
      p.hidden = p.id !== pageId;
    });
  }

  function initSharePage() {
    const defaultGithubPages = "https://yaoshuchin.github.io/ntjh-dayungs-menu/";
    const currentUrl =
      window.location.protocol.startsWith("http") && !window.location.hostname.includes("localhost")
        ? window.location.href.split("#")[0]
        : defaultGithubPages;
    els.shareTargetUrl.value = currentUrl;
    updateQrCode(currentUrl);
  }

  function updateQrCode(rawUrl) {
    const url = (rawUrl || "").trim() || "https://yaoshuchin.github.io/ntjh-dayungs-menu/";
    els.shareTargetUrl.value = url;
    els.qrDisplayUrl.textContent = url;
    const encoded = encodeURIComponent(url);
    els.qrCodeImg.onerror = () => {
      els.qrCodeImg.onerror = null;
      els.qrCodeImg.src = `https://quickchart.io/qr?size=240&text=${encoded}`;
    };
    els.qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encoded}`;
  }

  async function generateShortUrl() {
    const target = (els.shareTargetUrl.value || "").trim();
    if (!target || !target.startsWith("http")) {
      showToast("請先輸入有效的 https:// 網址");
      return;
    }
    els.btnGenerateShortUrl.disabled = true;
    els.shortUrlStatus.textContent = "產生中...";

    try {
      const res = await fetch(
        `https://is.gd/create.php?format=json&url=${encodeURIComponent(target)}`
      );
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      if (data.shorturl) {
        els.shortUrlInput.value = data.shorturl;
        els.shortUrlStatus.textContent = "已產生短網址！";
        showToast("縮網址產生成功");
      } else {
        throw new Error(data.errormessage || "產生失敗");
      }
    } catch {
      els.shortUrlStatus.textContent = "無法連線至縮網址服務，請使用備用連結或稍後再試。";
      showToast("縮網址連線失敗，可直接使用備用網址");
    } finally {
      els.btnGenerateShortUrl.disabled = false;
    }
  }

  function downloadQrImage() {
    const src = els.qrCodeImg.src;
    if (!src) return;
    const a = document.createElement("a");
    a.href = src;
    a.target = "_blank";
    a.download = "南投國中_大苑子訂購QRCode.png";
    a.click();
  }

  function exportOrdersJson() {
    if (state.orders.length === 0) {
      showToast("目前尚無訂購紀錄可備份");
      return;
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      school: "南投國中",
      orders: state.orders
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `南投國中_大苑子訂單備份_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`已備份 ${state.orders.length} 筆訂購資料 (JSON)`);
  }

  function handleImportJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = Array.isArray(parsed) ? parsed : parsed.orders;
        if (!Array.isArray(incoming)) throw new Error("格式不正確");

        const existingIds = new Set(state.orders.map((o) => o.id));
        let added = 0;
        incoming.forEach((o) => {
          if (o && o.id && o.student && Array.isArray(o.items) && !existingIds.has(o.id)) {
            state.orders.push(o);
            added++;
          }
        });
        saveOrders();
        showToast(`匯入完成，新增 ${added} 筆訂購紀錄`);
      } catch {
        showToast("備份檔案格式錯誤，無法匯入");
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  }

  function copyText(text, successMsg) {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(
      () => showToast(successMsg),
      () => showToast("瀏覽器不支援自動複製，請手動複製")
    );
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  init();
})();
