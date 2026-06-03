// ▼ サンプルデータ（kintone から取得した想定）
let scheduleData = [];

fetch("./data/sampleSchedule.json")
  .then(res => res.json())
  .then(data => {
    scheduleData = data;
  });


// ▼ ボタン押下時の処理
document.getElementById("analyzeBtn").addEventListener("click", () => {

  // ① 今週の予定を自然言語で要約（Copilot に生成させる）
  const summary = summarizeSchedule(scheduleData);
  document.getElementById("summary").innerHTML = summary;

  // ② 意識すべきこと・リスク（Copilot に生成させる）
  const advice = generateAdvice(scheduleData);
  document.getElementById("advice").innerHTML = advice;

  // ③ 優先度付け（Copilot に生成させる）
  const priority = generatePriority(scheduleData);
  document.getElementById("priority").innerHTML = priority;
});

// ▼ 以下の3つの関数は Copilot に作ってもらう
function summarizeSchedule(data) {
  const items = Array.isArray(data) ? data : [];
  if (items.length === 0) {
    return "<p>今週のスケジュールデータがありません。</p>";
  }

  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((day + 6) % 7));
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  const parseDateTime = (value) => {
    if (!value) return null;
    const date = new Date(value.replace(" ", "T"));
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const formatMonthDay = (date) => `${date.getMonth() + 1}月${date.getDate()}日`;
  const formatTime = (date) => `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;

  const weekEvents = [];
  const undecidedEvents = [];

  items.forEach((item) => {
    const start = parseDateTime(item.start);
    if (!start) {
      undecidedEvents.push(item);
      return;
    }
    if (start >= monday && start <= sunday) {
      weekEvents.push({ ...item, startDate: start });
    }
  });

  const summaryParts = [];
  if (weekEvents.length === 0) {
    summaryParts.push(`<p>今週（${formatMonthDay(monday)}〜${formatMonthDay(sunday)}）の予定はありません。</p>`);
  } else {
    weekEvents.sort((a, b) => a.startDate - b.startDate);
    const first = weekEvents[0];
    const last = weekEvents[weekEvents.length - 1];
    summaryParts.push(
      `<p>今週（${formatMonthDay(monday)}〜${formatMonthDay(sunday)}）の予定は${weekEvents.length}件あります。` +
        `最初は${formatMonthDay(first.startDate)} ${formatTime(first.startDate)}の「${first.title}」（${first.company}）、` +
        `最後は${formatMonthDay(last.startDate)} ${formatTime(last.startDate)}の「${last.title}」（${last.company}）です。</p>`
    );
  }

  if (undecidedEvents.length > 0) {
    const titles = undecidedEvents.map((item) => `「${item.title}」`).join("、");
    summaryParts.push(
      `<p>日程未定の予定が${undecidedEvents.length}件あります。${titles}など、調整が必要です。</p>`
    );
  }

  return summaryParts.join("");
}

function generateAdvice(data) {
  const items = Array.isArray(data) ? data : [];
  if (items.length === 0) {
    return "<p>予定データがありません。予定を追加してから再度分析してください。</p>";
  }

  const parseDateTime = (value) => {
    if (!value) return null;
    const date = new Date(value.replace(" ", "T"));
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const now = new Date();
  const soonEvents = items.filter((item) => {
    const start = parseDateTime(item.start);
    if (!start) return false;
    const diffMs = start.getTime() - now.getTime();
    return diffMs >= 0 && diffMs <= 3 * 24 * 60 * 60 * 1000;
  });

  const advice = [];

  if (soonEvents.length > 0) {
    advice.push("近い予定があるので、準備と移動時間を早めに確認してください。");
  }

  const hasInterview = items.some((item) => /面接|面談/.test(item.title));
  if (hasInterview) {
    advice.push("面接・面談では企業研究と質問の準備をしておきましょう。");
  }

  const hasExplanation = items.some((item) => /説明会/.test(item.title));
  if (hasExplanation) {
    advice.push("説明会は時間や場所を再確認し、遅刻しないよう余裕をもって行動してください。");
  }

  if (advice.length === 0) {
    advice.push("予定に合わせて、前日までに持ち物と移動手段を確認してください。");
  }

  return `<ul>${advice.slice(0, 3).map((text) => `<li>${text}</li>`).join("")}</ul>`;
}

function generatePriority(data) {
  const items = Array.isArray(data) ? data : [];
  if (items.length === 0) {
    return "<p>予定データがありません。予定を登録すると優先度分析が表示されます。</p>";
  }

  const parseDateTime = (value) => {
    if (!value) return null;
    const date = new Date(value.replace(" ", "T"));
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const now = new Date();
  const msPerDay = 24 * 60 * 60 * 1000;

  const rows = items.map((item) => {
    const start = parseDateTime(item.start);
    const diff = start ? (start.getTime() - now.getTime()) / msPerDay : null;
    let priority = "低";
    let reason = "予定日がまだ先なので、準備は直前で問題ありません。";

    if (!start) {
      priority = "中";
      reason = "日程未定のため、候補日や調整を優先して確認しましょう。";
    } else if (/選考中/.test(item.status)) {
      priority = "高";
      reason = "選考中の予定なので進捗や連絡を優先して確認してください。";
    } else if (diff !== null && diff <= 3 && diff >= 0) {
      priority = "高";
      reason = "開始が近いので、準備と移動を最優先で進めてください。";
    } else if (diff !== null && diff <= 7 && diff >= 0) {
      priority = "中";
      reason = "1週間以内の予定なので、準備や持ち物を早めに確認しましょう。";
    }

    return `<li>「${item.title}」 (${item.company}) - <strong>${priority}</strong>：${reason}</li>`;
  });

  return `<ul>${rows.join("")}</ul>`;
}
