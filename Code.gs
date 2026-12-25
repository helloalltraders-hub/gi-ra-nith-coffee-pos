const CONFIG = Object.freeze({
  botToken: "ដាក់_BOT_TOKEN_របស់អ្នកនៅទីនេះ",
  chatId: "ដាក់_GROUP_CHAT_ID_របស់អ្នកនៅទីនេះ",
  sheetName: "Sales",
  timeZone: "Asia/Phnom_Penh",
  lockTimeoutMs: 10000
});

const SHEET_HEADERS = Object.freeze([
  "Order ID",
  "Timestamp",
  "Items",
  "Total Cups",
  "Total USD",
  "Total KHR",
  "Payment",
  "Status"
]);

const PAYMENT_LABELS = Object.freeze({
  ABA: "ABA KHQR",
  ACLEDA: "ACLEDA KHQR",
  KB_PRASAC: "KB PRASAC KHQR",
  CASH: "សាច់ប្រាក់ (Cash)"
});

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function toFiniteNumber_(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function escapeTelegramMarkdown_(value) {
  return String(value || "").replace(/([_*`\[])/g, "\\$1");
}

function getOrCreateSalesSheet_(ss) {
  let sheet = ss.getSheetByName(CONFIG.sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.sheetName);
    sheet.appendRow(Array.from(SHEET_HEADERS));
  }
  return sheet;
}

function formatSweetLabel_(sweet) {
  const clean = String(sweet || "").trim();
  if (!clean || clean === "-") return "";
  return ` [ផ្អែម ${clean}]`;
}

function formatDateKey_(date) {
  return Utilities.formatDate(date, CONFIG.timeZone, "yyyy-MM-dd");
}

function formatDateTime_(date) {
  return Utilities.formatDate(date, CONFIG.timeZone, "yyyy-MM-dd HH:mm:ss");
}

function classifyPayment_(payment) {
  const text = String(payment || "");
  if (text.includes("ABA")) return "ABA";
  if (text.includes("ACLEDA")) return "ACLEDA";
  if (text.includes("KB PRASAC")) return "KB_PRASAC";
  if (text.includes("Cash") || text.includes("សាច់ប្រាក់")) return "CASH";
  return "OTHER";
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ status: "error", message: "Empty request body" });
    }

    const data = JSON.parse(e.postData.contents);
    const action = data && data.action;

    if (action === "new_order") {
      const lock = LockService.getScriptLock();
      lock.waitLock(CONFIG.lockTimeoutMs);
      try {
        return handleNewOrder_(data);
      } finally {
        lock.releaseLock();
      }
    }

    if (action === "daily_summary") {
      return handleDailySummary_();
    }

    return jsonResponse_({ status: "error", message: `Unsupported action: ${action}` });
  } catch (err) {
    return jsonResponse_({
      status: "error",
      message: err && err.message ? err.message : String(err)
    });
  }
}

function handleNewOrder_(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  if (!items.length) {
    return jsonResponse_({ status: "error", message: "Cart items are empty" });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateSalesSheet_(ss);

  const now = new Date();
  const todayStr = formatDateKey_(now);
  const nowStr = formatDateTime_(now);

  const rows = sheet.getDataRange().getValues();
  let todayCount = 0;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][1] || "").startsWith(todayStr)) {
      todayCount++;
    }
  }
  const orderId = String(todayCount + 1).padStart(3, "0");

  let totalCups = 0;
  const itemsSummary = items.map(item => {
    const qty = Math.max(0, toFiniteNumber_(item.qty, 0));
    totalCups += qty;
    const sweetTag = formatSweetLabel_(item.sweet);
    return `${item.name}${sweetTag} x${qty}`;
  }).join(", ");

  const itemsTelegram = items.map(item => {
    const qty = Math.max(0, toFiniteNumber_(item.qty, 0));
    const lineUsd = toFiniteNumber_(item.price, 0);
    const sweetTag = formatSweetLabel_(item.sweet);
    const safeName = escapeTelegramMarkdown_(`${item.name}${sweetTag}`);
    return `• ${safeName} x${qty} = $${lineUsd.toFixed(2)}`;
  }).join("\n");

  const totalUsd = toFiniteNumber_(data.totalUsd, 0);
  const totalKhr = toFiniteNumber_(data.totalKhr, 0);
  const payment = String(data.payment || "Unknown");
  const safePayment = escapeTelegramMarkdown_(payment);

  sheet.appendRow([
    "#" + orderId,
    nowStr,
    itemsSummary,
    totalCups,
    totalUsd,
    totalKhr,
    payment,
    "Paid"
  ]);

  const msg =
    `☕ *វិក្កយបត្រថ្មី (Order #${orderId})*\n` +
    `🕒 ម៉ោង: \`${nowStr}\`\n` +
    `━━━━━━━━━━━━━━━━━━\n` +
    `${itemsTelegram}\n` +
    `━━━━━━━━━━━━━━━━━━\n` +
    `💵 សរុប (USD): *$${totalUsd.toFixed(2)}*\n` +
    `🇰🇭 សរុប (KHR): *${totalKhr.toLocaleString()} ៛*\n` +
    `💳 ទូទាត់តាម: *${safePayment}*`;

  sendTelegramMessage_(msg);

  return jsonResponse_({ status: "success", orderId });
}

function handleDailySummary_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateSalesSheet_(ss);

  const todayStr = formatDateKey_(new Date());
  const rows = sheet.getDataRange().getValues();

  const totals = {
    orderCount: 0,
    cupsCount: 0,
    sumUsd: 0,
    sumKhr: 0,
    payments: {
      ABA: 0,
      ACLEDA: 0,
      KB_PRASAC: 0,
      CASH: 0,
      OTHER: 0
    }
  };

  for (let i = 1; i < rows.length; i++) {
    if (!String(rows[i][1] || "").startsWith(todayStr)) continue;

    const cups = toFiniteNumber_(rows[i][3], 0);
    const usd = toFiniteNumber_(rows[i][4], 0);
    const khr = toFiniteNumber_(rows[i][5], 0);
    const bucket = classifyPayment_(rows[i][6]);

    totals.orderCount++;
    totals.cupsCount += cups;
    totals.sumUsd += usd;
    totals.sumKhr += khr;
    totals.payments[bucket] += usd;
  }

  if (totals.orderCount === 0) {
    return jsonResponse_({ status: "empty" });
  }

  let paymentLines =
    `🏦 ${PAYMENT_LABELS.ABA}: *$${totals.payments.ABA.toFixed(2)}*\n` +
    `🏦 ${PAYMENT_LABELS.ACLEDA}: *$${totals.payments.ACLEDA.toFixed(2)}*\n` +
    `🏦 ${PAYMENT_LABELS.KB_PRASAC}: *$${totals.payments.KB_PRASAC.toFixed(2)}*\n` +
    `💵 ${PAYMENT_LABELS.CASH}: *$${totals.payments.CASH.toFixed(2)}*`;

  if (totals.payments.OTHER > 0) {
    paymentLines += `\n💳 ផ្សេងៗ: *$${totals.payments.OTHER.toFixed(2)}*`;
  }

  const summaryMsg =
    `📊 *របាយការណ៍បិទបញ្ជីប្រចាំថ្ងៃ*\n` +
    `📅 កាលបរិច្ឆេទ: \`${todayStr}\`\n` +
    `━━━━━━━━━━━━━━━━━━\n` +
    `🧾 វិក្កយបត្រសរុប: *${totals.orderCount}*\n` +
    `🥤 កែវលក់ដាច់សរុប: *${totals.cupsCount} កែវ*\n` +
    `━━━━━━━━━━━━━━━━━━\n` +
    `${paymentLines}\n` +
    `━━━━━━━━━━━━━━━━━━\n` +
    `💰 *ចំណូលសរុប (USD): $${totals.sumUsd.toFixed(2)}*\n` +
    `🇰🇭 *ចំណូលសរុប (KHR): ${totals.sumKhr.toLocaleString()} ៛*`;

  sendTelegramMessage_(summaryMsg);

  return jsonResponse_({ status: "success" });
}

function sendTelegramMessage_(text) {
  if (!CONFIG.botToken || CONFIG.botToken.includes("ដាក់_BOT_TOKEN") || !CONFIG.chatId || CONFIG.chatId.includes("ដាក់_GROUP_CHAT_ID")) {
    throw new Error("Telegram botToken or chatId is not configured");
  }

  const url = `https://api.telegram.org/bot${CONFIG.botToken}/sendMessage`;
  const options = {
    method: "post",
    contentType: "application/json",
    muteHttpExceptions: true,
    payload: JSON.stringify({
      chat_id: CONFIG.chatId,
      text,
      parse_mode: "Markdown"
    })
  };

  const res = UrlFetchApp.fetch(url, options);
  const code = res.getResponseCode();
  const body = res.getContentText();
  if (code < 200 || code >= 300) {
    throw new Error(`Telegram API HTTP ${code}: ${body}`);
  }

  try {
    const parsed = JSON.parse(body);
    if (parsed && parsed.ok === false) {
      throw new Error(`Telegram API error: ${parsed.description || body}`);
    }
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error(`Invalid Telegram API JSON response: ${body}`);
    }
    throw err;
  }
}