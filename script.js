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
  return "（ここに Copilot が生成した要約が入ります）";
}

function generateAdvice(data) {
  return "（ここに Copilot が生成したアドバイスが入ります）";
}

function generatePriority(data) {
  return "（ここに Copilot が生成した優先度が入ります）";
}
