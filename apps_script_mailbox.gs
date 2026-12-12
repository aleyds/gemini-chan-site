/**
 * Gemini 娘猫猫网站 · 反馈信箱免登录收信 + 实时触发接口 (Google Apps Script)
 * 使用方法：
 * 1. 打开 Google 表格《GEMINI-CHAN 猫猫网站 · 每日热梗运维库》
 * 2. 顶部菜单点击「扩展程序」→「Apps Script」
 * 3. 清空默认代码，粘贴本文件全部内容并保存
 * 4. 右上角点击「部署」→「新建部署」→ 类型选「Web 应用」
 *    - 执行身份：我
 *    - 谁可以访问：任何人
 *    （首次部署会提示授权读写表格和发送邮件，点允许即可）
 * 5. 复制生成的 Web 应用 URL，粘贴到 index.html 的 MAILBOX_SCRIPT_URL 常量里即可！
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("FeedbackLetters");
    if (!sheet) {
      sheet = ss.insertSheet("FeedbackLetters");
      sheet.appendRow([
        "Letter_ID", "Date", "Sender_Name", "Requested_Topic",
        "Outfit_Wish", "Letter_Message", "Status", "Adopted_Date", "Gemini_Reply"
      ]);
    }

    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var nextNum = Math.max(1, sheet.getLastRow());
    var letterId = "LTR-" + ("000" + nextNum).slice(-3);
    var today = Utilities.formatDate(new Date(), "Asia/Shanghai", "yyyy-MM-dd");

    var sender = String(data.Sender_Name || "匿名猫粉").slice(0, 60);
    var topic = String(data.Requested_Topic || "").slice(0, 150);
    var outfit = String(data.Outfit_Wish || "").slice(0, 150);
    var msg = String(data.Letter_Message || "").slice(0, 600);

    sheet.appendRow([
      letterId, today, sender, topic, outfit, msg, "PENDING", "", ""
    ]);

    // 实时给自己发一封 [猫猫信箱] 邮件，自动唤醒云端触发任务自主讨论并制作主题
    var ownerEmail = Session.getEffectiveUser().getEmail();
    if (ownerEmail) {
      var subject = "[猫猫信箱] 新来信 " + letterId + "：" + topic;
      var body = [
        "信件编号：" + letterId,
        "投信日期：" + today,
        "投信人：" + sender,
        "许愿主题：" + topic,
        "穿搭许愿：" + (outfit || "未指定，由造型师自由发挥"),
        "来信正文：" + (msg || "（无补充正文）")
      ].join("\n");
      MailApp.sendEmail(ownerEmail, subject, body);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, id: letterId }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "Gemini-chan Mailbox Online" }))
    .setMimeType(ContentService.MimeType.JSON);
}
