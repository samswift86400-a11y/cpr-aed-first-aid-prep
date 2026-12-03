/* CPR+AED 刷题助手引擎：纯原生 JS，本地双击即可运行；联网自动同步远端分片题库。 */
(function () {
  "use strict";

  var RAW_BASE = "https://raw.githubusercontent.com/samswift86400-a11y/cpr-aed-first-aid-prep/main/app/data/";
  var DEFAULT_PART_COUNT = 8;
  var CACHE_KEY = "cpr_bank_cache";
  var WRONG_KEY = "cpr_wrong";
  var EXAM_TOTAL = 20;
  var EXAM_SECONDS = 30 * 60;
  var PASS_LINE = 80;

  var BANK = null;
  var list = [];
  var index = 0;
  var mode = "practice";
  var examAnswers = [];
  var timerId = null;
  var timeLeft = EXAM_SECONDS;

  function $(id) { return document.getElementById(id); }
  var panels = { home: $("home"), quiz: $("quiz"), result: $("result"), oral: $("oral") };

  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY)) || null; } catch (e) { return null; }
  }
  function saveCache(bank) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(bank)); } catch (e) {}
  }
  function setStatus(text) { $("sync-status").textContent = text; }

  function applyBank(bank, source) {
    BANK = bank;
    $("bank-version").textContent = "题库 v" + bank.version;
    setStatus(source);
  }

  function fetchJSON(u) {
    return fetch(u, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    });
  }

  function loadBank(force) {
    var cached = loadCache();

    fetchJSON(RAW_BASE + "meta.json")
      .then(function (meta) {
        var partCount = meta.partCount || DEFAULT_PART_COUNT;
        var partUrls = [];
        for (var i = 1; i <= partCount; i++) partUrls.push(RAW_BASE + "q_part_" + i + ".json");
        return Promise.all(partUrls.map(function (u) {
          return fetchJSON(u).catch(function () { return { questions: [] }; });
        })).then(function (parts) {
          var qs = [];
          parts.forEach(function (p) { qs = qs.concat(p.questions || []); });
          var bank = {
            version: meta.version, updatedAt: meta.updatedAt, source: meta.source,
            oral: meta.oral, questions: qs
          };
          saveCache(bank);
          applyBank(bank, "已联网同步最新题库");
        });
      })
      .catch(function () {
        if (cached) { applyBank(cached, "离线：使用本地缓存题库"); return; }
        if (window.CPR_BANK && window.CPR_BANK.questions) { applyBank(window.CPR_BANK, "离线：使用内置题库"); return; }
        setStatus("题库加载失败，请联网后重试");
      })
      .then(function () { if (force && BANK) renderWrongCount(); });
  }

  function loadWrong() {
    try { return JSON.parse(localStorage.getItem(WRONG_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveWrong(map) {
    try { localStorage.setItem(WRONG_KEY, JSON.stringify(map)); } catch (e) {}
  }
  function addWrong(q) {
    var map = loadWrong();
    map[q.id] = q;
    saveWrong(map);
  }
  function removeWrong(qid) {
    var map = loadWrong();
    delete map[qid];
    saveWrong(map);
  }
  function renderWrongCount() { return Object.keys(loadWrong()).length; }

  function show(name) {
    Object.keys(panels).forEach(function (k) { panels[k].classList.toggle("hidden", k !== name); });
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function allQuestions() { return BANK ? BANK.questions.slice() : []; }

  function startPractice(useRandom) {
    mode = "practice";
    list = useRandom ? shuffle(allQuestions()) : allQuestions();
    index = 0;
    show("quiz");
    renderQuestion();
  }

  function startExam() {
    mode = "exam";
    list = shuffle(allQuestions()).slice(0, EXAM_TOTAL);
    examAnswers = [];
    index = 0;
    timeLeft = EXAM_SECONDS;
    show("quiz");
    $("btn-submit").classList.remove("hidden");
    $("btn-next").classList.add("hidden");
    $("quiz-timer").classList.remove("hidden");
    renderQuestion();
    startTimer();
  }

  function startWrong() {
    var map = loadWrong();
    list = Object.keys(map).map(function (k) { return map[k]; });
    if (list.length === 0) {
      mode = "wrong";
      show("home");
      alert("错题本还是空的，先去练习或模拟考吧。");
      return;
    }
    mode = "wrong";
    index = 0;
    show("quiz");
    renderQuestion();
  }

  function showOral() {
    show("oral");
    var box = $("oral-body");
    box.innerHTML = "";
    (BANK.oral || []).forEach(function (o) {
      var div = document.createElement("div");
      div.className = "oral-item";
      var h = document.createElement("h3");
      h.textContent = o.title;
      var p = document.createElement("p");
      p.textContent = o.points;
      div.appendChild(h); div.appendChild(p);
      box.appendChild(div);
    });
  }

  function optionsOf(q) {
    if (q.type === "judge") return ["正确（√）", "错误（×）"];
    return q.options;
  }
  function answerIndex(q) {
    if (q.type === "judge") return q.answer ? 0 : 1;
    return q.answer;
  }

  function renderQuestion() {
    var box = $("quiz-body");
    if (index >= list.length) { finishMode(); return; }
    var q = list[index];
    box.innerHTML = "";

    $("quiz-progress").textContent = "第 " + (index + 1) + " / " + list.length + " 题";

    var stem = document.createElement("div");
    stem.className = "stem";
    var tag = document.createElement("span");
    tag.className = "topic-tag";
    tag.textContent = "【" + (q.topic || "") + "】 ";
    stem.appendChild(tag);
    stem.appendChild(document.createTextNode(q.stem));
    box.appendChild(stem);

    var opts = optionsOf(q);
    var wrap = document.createElement("div");
    wrap.className = "options";
    opts.forEach(function (text, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      var letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = q.type === "judge" ? (i === 0 ? "√" : "×") : String.fromCharCode(65 + i);
      var label = document.createElement("span");
      label.textContent = text;
      btn.appendChild(letter); btn.appendChild(label);
      btn.addEventListener("click", function () { choose(i, btn); });
      wrap.appendChild(btn);
    });
    box.appendChild(wrap);

    var fb = document.createElement("div");
    fb.className = "feedback hidden";
    fb.id = "feedback";
    box.appendChild(fb);

    $("btn-next").classList.add("hidden");
  }

  function choose(i, btnEl) {
    var q = list[index];
    var correct = answerIndex(q);
    var opts = document.querySelectorAll("#quiz-body .option");

    if (mode === "exam") {
      examAnswers[index] = { q: q, chosen: i };
      opts.forEach(function (o) { o.classList.remove("disabled"); });
      btnEl.classList.add("correct");
      if (index < list.length - 1) { index++; renderQuestion(); }
      else { finishExam(); }
      return;
    }

    var isRight = i === correct;
    opts.forEach(function (o, k) {
      o.classList.add("disabled");
      if (k === correct) o.classList.add("correct");
    });
    if (!isRight) btnEl.classList.add("wrong");

    var fb = $("feedback");
    fb.classList.remove("hidden");
    fb.className = "feedback " + (isRight ? "ok" : "bad");
    fb.innerHTML = "";
    var v = document.createElement("div");
    v.className = "verdict";
    v.textContent = isRight ? "回答正确" : "回答错误";
    var ex = document.createElement("div");
    ex.textContent = "解析：" + q.explain;
    fb.appendChild(v); fb.appendChild(ex);

    if (isRight) { removeWrong(q.id); } else { addWrong(q); }
    $("btn-next").classList.remove("hidden");
  }

  function next() { index++; renderQuestion(); }

  function finishMode() {
    if (mode === "wrong") { show("home"); return; }
    show("result");
    $("result-body").innerHTML = "<p>本套练习已完成，可返回首页继续随机练习或进入错题本巩固。</p>";
    $("btn-result-retry").classList.add("hidden");
  }

  function startTimer() {
    renderTimer();
    timerId = setInterval(function () {
      timeLeft--;
      renderTimer();
      if (timeLeft <= 0) { finishExam(true); }
    }, 1000);
  }
  function renderTimer() {
    var m = Math.floor(timeLeft / 60), s = timeLeft % 60;
    $("quiz-timer").textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function finishExam(timeout) {
    if (timerId) { clearInterval(timerId); timerId = null; }
    var score = 0;
    var per = 100 / list.length;
    var rows = [];
    list.forEach(function (q, i) {
      var rec = examAnswers[i] || { q: q, chosen: -1 };
      var right = answerIndex(q);
      var ok = rec.chosen === right;
      if (ok) score += per; else addWrong(q);
      rows.push({ q: q, chosen: rec.chosen, right: right, ok: ok });
    });
    score = Math.round(score);
    show("result");
    var pass = score >= PASS_LINE;
    var body = $("result-body");
    body.innerHTML = "";

    var big = document.createElement("div");
    big.className = "score-big " + (pass ? "pass" : "fail");
    big.textContent = score + " 分";
    body.appendChild(big);
    var tip = document.createElement("p");
    tip.textContent = (timeout ? "时间已到，自动交卷。" : "") + "合格线 " + PASS_LINE + " 分，" + (pass ? "恭喜合格！" : "尚未合格，建议回到错题本巩固。");
    body.appendChild(tip);

    var stat = document.createElement("div");
    stat.className = "stat-row";
    stat.innerHTML = "<div class='stat'>答对 <b>" + rows.filter(function (r) { return r.ok; }).length + "</b> / " + rows.length + "</div>";
    body.appendChild(stat);

    rows.forEach(function (r, i) {
      var item = document.createElement("div");
      item.className = "oral-item";
      var h = document.createElement("h3");
      h.textContent = (r.ok ? "✔ " : "✘ ") + (i + 1) + ". " + r.q.stem;
      var p = document.createElement("p");
      var opts = optionsOf(r.q);
      var chosenText = r.chosen < 0 ? "未作答" : opts[r.chosen];
      p.textContent = "你的答案：" + chosenText + "　｜　正确答案：" + opts[r.right] + "。解析：" + r.q.explain;
      item.appendChild(h); item.appendChild(p);
      body.appendChild(item);
    });

    $("btn-result-retry").classList.remove("hidden");
  }

  function bind() {
    document.querySelectorAll(".mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".mode-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var m = btn.dataset.mode;
        if (m === "practice") startPractice(false);
        else if (m === "random") startPractice(true);
        else if (m === "exam") startExam();
        else if (m === "wrong") startWrong();
        else if (m === "oral") showOral();
      });
    });

    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("click", function () {
        var g = card.dataset.goto;
        var map = { practice: "practice", random: "random", exam: "exam", wrong: "wrong", oral: "oral" };
        var btn = document.querySelector(".mode-btn[data-mode='" + map[g] + "']");
        if (btn) btn.click();
      });
    });

    $("btn-next").addEventListener("click", next);
    $("btn-exit").addEventListener("click", function () { show("home"); });
    $("btn-submit").addEventListener("click", function () { finishExam(false); });
    $("btn-result-retry").addEventListener("click", startExam);
    $("btn-result-home").addEventListener("click", function () { show("home"); });
    $("btn-oral-home").addEventListener("click", function () { show("home"); });
    $("btn-refresh").addEventListener("click", function () {
      setStatus("正在检查更新…");
      loadBank(true);
    });
  }

  loadBank(false).then(function () { bind(); });
})();
