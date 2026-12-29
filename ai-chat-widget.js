/* Trợ lý AI Tư vấn 24/7 — Trung Tâm Đào Tạo Lái Xe Hưng Thịnh TP.HCM (Thanh Hải - 0938 152 338)
 * Kết nối bảo mật qua Vercel Serverless Gemini API (KHÔNG lưu API key phía trình duyệt). */
(function () {
  if (window.__HUNG_THINH_AI_CHAT_INIT__) return;
  window.__HUNG_THINH_AI_CHAT_INIT__ = true;

  const API_URL = "https://hung-thinh-ai-chat.vercel.app/api/chat";
  const QUICK_QUESTIONS = [
    "💰 Học phí A1, A, B, C1 đầu năm 2027?",
    "🗓 Lịch thi A1 & A tháng 01/2027?",
    "📍 4 địa chỉ văn phòng TP.HCM ở đâu?",
    "⚠️ Sát hạch từ 01/03/2027 thay đổi gì?",
  ];

  const css = `
    #ht-ai-launcher {
      position: fixed; right: 18px; bottom: 82px; z-index: 9998;
      display: flex; align-items: center; gap: 10px;
      background: linear-gradient(135deg, #071A33 0%, #0E315E 100%);
      color: #FFFFFF; border: 2px solid #F59E0B; border-radius: 999px;
      padding: 11px 18px; font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      font-size: 14px; font-weight: 800; cursor: pointer;
      box-shadow: 0 12px 32px rgba(7, 26, 51, 0.38);
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }
    #ht-ai-launcher:hover { transform: translateY(-2px); box-shadow: 0 16px 38px rgba(7, 26, 51, 0.48); }
    #ht-ai-launcher .ht-dot {
      width: 10px; height: 10px; border-radius: 50%; background: #22C55E;
      box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
      animation: htPulse 1.8s infinite;
    }
    @keyframes htPulse {
      0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
      70% { box-shadow: 0 0 0 9px rgba(34, 197, 94, 0); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }
    #ht-ai-box {
      position: fixed; right: 18px; bottom: 82px; z-index: 9999;
      width: 380px; max-width: calc(100vw - 24px);
      height: 540px; max-height: calc(100vh - 108px);
      background: #FFFFFF; border-radius: 20px;
      border: 1.5px solid #CBD5E1;
      box-shadow: 0 24px 64px rgba(7, 26, 51, 0.35);
      display: none; flex-direction: column; overflow: hidden;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }
    #ht-ai-box.open { display: flex; }
    .ht-head {
      background: linear-gradient(135deg, #071A33 0%, #0E315E 100%);
      color: #FFFFFF; padding: 14px 16px;
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      border-bottom: 2px solid #F59E0B;
    }
    .ht-head-left { display: flex; align-items: center; gap: 10px; }
    .ht-avatar {
      width: 38px; height: 38px; border-radius: 11px; background: #F59E0B; color: #071A33;
      font-weight: 900; font-size: 15px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .ht-head-title { font-size: 14.5px; font-weight: 800; line-height: 1.2; }
    .ht-head-sub { font-size: 11.5px; color: #86EFAC; margin-top: 2px; font-weight: 600; }
    .ht-close {
      background: rgba(255,255,255,0.14); color: #FFFFFF; border: none;
      width: 30px; height: 30px; border-radius: 50%; cursor: pointer;
      font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center;
    }
    .ht-close:hover { background: rgba(255,255,255,0.26); }
    .ht-msgs {
      flex: 1; overflow-y: auto; padding: 14px; background: #F8FAFC;
      display: flex; flex-direction: column; gap: 10px;
    }
    .ht-msg {
      max-width: 88%; padding: 10px 13px; border-radius: 14px;
      font-size: 13.5px; line-height: 1.5; word-wrap: break-word;
    }
    .ht-msg.bot {
      align-self: flex-start; background: #FFFFFF; color: #0F172A;
      border: 1px solid #E2E8F0; border-bottom-left-radius: 4px;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
    }
    .ht-msg.user {
      align-self: flex-end; background: #071A33; color: #FFFFFF;
      border-bottom-right-radius: 4px;
    }
    .ht-msg a { color: #0284C7; font-weight: 700; text-decoration: none; }
    .ht-chips {
      display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px 4px;
      background: #F8FAFC; border-top: 1px solid #E2E8F0;
    }
    .ht-chip {
      background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D;
      border-radius: 999px; padding: 5px 10px; font-size: 12px; font-weight: 700;
      cursor: pointer; transition: 0.15s;
    }
    .ht-chip:hover { background: #FDE68A; }
    .ht-form {
      display: flex; gap: 8px; padding: 10px 12px; background: #FFFFFF;
      border-top: 1px solid #E2E8F0;
    }
    .ht-form input {
      flex: 1; padding: 9px 12px; border: 1.5px solid #CBD5E1; border-radius: 10px;
      font-size: 13.5px; font-family: inherit; outline: none; color: #0F172A;
    }
    .ht-form input:focus { border-color: #F59E0B; }
    .ht-form button {
      background: #071A33; color: #FBBF24; border: none; border-radius: 10px;
      padding: 0 15px; font-weight: 800; font-size: 13.5px; cursor: pointer;
    }
    .ht-form button:disabled { opacity: 0.55; cursor: wait; }
    .ht-foot {
      display: flex; gap: 6px; padding: 7px 12px 10px; background: #FFFFFF;
      font-size: 12px; justify-content: space-between;
    }
    .ht-foot a {
      flex: 1; text-align: center; text-decoration: none; font-weight: 800;
      padding: 6px 8px; border-radius: 8px;
    }
    .ht-foot .f-call { background: #FEF3C7; color: #92400E; }
    .ht-foot .f-zalo { background: #E0F2FE; color: #0369A1; }
    @media (max-width: 520px) {
      #ht-ai-launcher { right: 12px; bottom: 72px; padding: 10px 14px; font-size: 13px; }
      #ht-ai-box { right: 12px; bottom: 72px; width: calc(100vw - 24px); height: 74vh; }
    }
  `;

  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  const launcher = document.createElement("button");
  launcher.id = "ht-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Mở trợ lý AI tư vấn học lái xe 24/7");
  launcher.innerHTML = `<span class="ht-dot"></span><span>🤖 Hỏi AI Tư Vấn 24/7</span>`;

  const box = document.createElement("div");
  box.id = "ht-ai-box";
  box.innerHTML = `
    <div class="ht-head">
      <div class="ht-head-left">
        <div class="ht-avatar">HT</div>
        <div>
          <div class="ht-head-title">Trợ lý AI Thanh Hải</div>
          <div class="ht-head-sub">● Trực tuyến 24/7 • Gemini AI</div>
        </div>
      </div>
      <button type="button" class="ht-close" id="ht-ai-close" aria-label="Đóng khung chat">✕</button>
    </div>
    <div class="ht-msgs" id="ht-ai-msgs"></div>
    <div class="ht-chips" id="ht-ai-chips"></div>
    <form class="ht-form" id="ht-ai-form">
      <input id="ht-ai-input" type="text" placeholder="Hỏi học phí, lịch thi, sân tập gần nhà..." autocomplete="off" maxlength="600" />
      <button id="ht-ai-send" type="submit">Gửi</button>
    </form>
    <div class="ht-foot">
      <a class="f-call" href="tel:0938152338">📞 Gọi 0938 152 338</a>
      <a class="f-zalo" href="https://zalo.me/0938152338" target="_blank" rel="noopener">💬 Zalo Thanh Hải</a>
    </div>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(box);

  const msgsEl = document.getElementById("ht-ai-msgs");
  const chipsEl = document.getElementById("ht-ai-chips");
  const formEl = document.getElementById("ht-ai-form");
  const inputEl = document.getElementById("ht-ai-input");
  const sendBtn = document.getElementById("ht-ai-send");
  const closeBtn = document.getElementById("ht-ai-close");

  const history = [];
  let busy = false;

  function formatText(raw) {
    const escaped = String(raw || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>")
      .replace(/(0938\s?152\s?338)/g, '<a href="tel:0938152338">$1</a>');
  }

  function addMessage(role, text) {
    const div = document.createElement("div");
    div.className = "ht-msg " + (role === "user" ? "user" : "bot");
    div.innerHTML = formatText(text);
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    return div;
  }

  addMessage(
    "bot",
    "Chào anh/chị ạ! Em là **Trợ lý AI của Thanh Hải — Trung Tâm Đào Tạo Lái Xe Hưng Thịnh TP.HCM**.\n\nAnh/chị đang quan tâm hạng **A1, A, B hay C1**? Chọn nhanh bên dưới hoặc gõ câu hỏi, em trả lời ngay trong vài giây!"
  );

  QUICK_QUESTIONS.forEach((q) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ht-chip";
    btn.textContent = q;
    btn.addEventListener("click", () => sendQuestion(q));
    chipsEl.appendChild(btn);
  });

  function openChat() {
    box.classList.add("open");
    launcher.style.display = "none";
    setTimeout(() => inputEl.focus(), 120);
  }

  function closeChat() {
    box.classList.remove("open");
    launcher.style.display = "flex";
  }

  launcher.addEventListener("click", openChat);
  closeBtn.addEventListener("click", closeChat);

  async function sendQuestion(text) {
    const q = String(text || "").trim();
    if (!q || busy) return;
    busy = true;
    sendBtn.disabled = true;
    inputEl.value = "";
    addMessage("user", q);
    const typingEl = addMessage("bot", "⏳ Trợ lý AI đang kiểm tra thông tin...");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: q,
          history: history.slice(-8),
          page: document.title || location.pathname,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.reply) {
        typingEl.innerHTML = formatText(data.reply);
        history.push({ role: "user", text: q });
        history.push({ role: "model", text: data.reply });
      } else {
        typingEl.innerHTML = formatText(
          "Dạ hiện kết nối AI hơi chậm một chút. Anh/chị nhắn trực tiếp **Zalo 0938 152 338 (Thanh Hải)** để em gửi ngay bảng học phí ưu đãi 2027 (A1 650K • A 1.550K • B 18,2tr chia 4 đợt • C1 20,8tr) và điểm tập gần nhà nhé!"
        );
      }
    } catch (_) {
      typingEl.innerHTML = formatText(
        "Không thể kết nối máy chủ AI lúc này. Anh/chị vui lòng gọi hoặc nhắn **Zalo 0938 152 338 (Thanh Hải)** để được hỗ trợ ngay 24/7 ạ!"
      );
    } finally {
      msgsEl.scrollTop = msgsEl.scrollHeight;
      busy = false;
      sendBtn.disabled = false;
      inputEl.focus();
    }
  }

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    sendQuestion(inputEl.value);
  });
})();
