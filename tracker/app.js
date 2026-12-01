/* Frontend Prep Tracker — vanilla JS, no build step. Depends on PLAN (plan-data.js) and Metrics (metrics.js). */
(function () {
  "use strict";

  var KEY = "fe-prep-tracker-v1";
  var CATCH_UP_DAYS = [5, 10, 13];
  var N = PLAN.days.length;
  var blockById = {};
  PLAN.blocks.forEach(function (b) { blockById[b.id] = b; });

  var state = load();
  var ui = { view: "today", day: clampDay(todayDay()) };

  // ---------- storage ----------
  function normalize(s) {
    s = s && typeof s === "object" ? s : {};
    s.tasks = s.tasks || {};
    s.log = s.log || {};
    s.confidence = s.confidence || {};
    s.timer = s.timer || null;
    return s;
  }
  function load() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return normalize({}); }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  function logFor(day) {
    var l = state.log[day] || (state.log[day] = {});
    l.minutes = l.minutes || {};
    return l;
  }

  // ---------- dates ----------
  // ?today=YYYY-MM-DD lets you preview the tracker as if it were another date.
  function todayISO() {
    var q = new URLSearchParams(location.search).get("today");
    return /^\d{4}-\d{2}-\d{2}$/.test(q || "") ? q : Metrics.localISO(new Date());
  }
  function todayDay() { return Metrics.dayForDate(PLAN, todayISO()); }
  function clampDay(d) { return Math.max(1, Math.min(N, d)); }
  function prettyDate(iso, opts) {
    return new Date(iso + "T00:00:00").toLocaleDateString(undefined, opts || { weekday: "short", day: "numeric", month: "short" });
  }

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pct(x) { return Math.round(x * 100) + "%"; }
  function fmt(m) { return Metrics.formatMinutes(m); }
  function clock(ms) {
    var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(r).padStart(2, "0");
  }
  function round1(x) { return Math.round(x * 10) / 10; }

  // ---------- repo links ----------
  var REPO_KEY = "fe-prep-repo-path";
  // Opened as a local file → we know where the repo is. On the live site, the user sets it once.
  function repoRoot() {
    if (location.protocol === "file:") return decodeURIComponent(location.pathname).replace(/\/tracker\/(index\.html)?$/, "");
    return (localStorage.getItem(REPO_KEY) || "").trim().replace(/\/$/, "");
  }
  function vscodeLink(root, path) { return "vscode://file" + encodeURI(root + "/" + path); }
  function githubLink(path) { return PLAN.repoUrl + "/blob/main/" + encodeURI(path); }
  function rateClass(r, good, warn) { return r >= good ? "good" : r >= warn ? "warn" : "bad"; }

  // ---------- timer ----------
  function elapsedMs() { return state.timer ? Date.now() - state.timer.startedAt : 0; }

  function stopTimer() {
    if (!state.timer) return;
    var t = state.timer;
    var mins = elapsedMs() / 60000;
    if (mins > 240) {
      // Probably forgot to stop it. Let the user decide what to keep.
      var keep = confirm("The " + blockById[t.block].label + " timer ran " + fmt(mins) + ". Log all of it?\n\nCancel to enter the minutes yourself.");
      if (!keep) {
        var entered = prompt("Minutes to log for " + blockById[t.block].label + ":", String(blockById[t.block].minutes));
        mins = Math.max(0, Number(entered) || 0);
      }
    }
    var l = logFor(t.day);
    l.minutes[t.block] = round1((Number(l.minutes[t.block]) || 0) + mins);
    state.timer = null;
    save();
  }

  function startTimer(day, block) {
    stopTimer();
    state.timer = { day: day, block: block, startedAt: Date.now() };
    save();
  }

  function tick() {
    var pill = document.getElementById("timer-pill");
    if (!state.timer) {
      pill.hidden = true;
      document.title = "Prep Tracker";
      return;
    }
    var label = blockById[state.timer.block].label + " · " + clock(elapsedMs());
    pill.hidden = false;
    document.getElementById("timer-pill-text").textContent = "Day " + state.timer.day + " · " + label;
    document.title = "● " + label;
    var run = document.getElementById("run-elapsed");
    if (run) run.textContent = clock(elapsedMs());
  }

  // ---------- shared pieces ----------
  function taskItem(t, opts) {
    var done = !!state.tasks[t.id];
    var tag = (opts && opts.dayTag ? "Day " + opts.dayTag + " · " : "") + blockById[t.block].label;
    return '<li class="' + (done ? "done" : "") + '">' +
      '<input type="checkbox" id="cb-' + t.id + (opts && opts.suffix || "") + '" data-key="cb-' + t.id + (opts && opts.suffix || "") + '" data-action="task" data-id="' + t.id + '"' + (done ? " checked" : "") + ">" +
      '<label for="cb-' + t.id + (opts && opts.suffix || "") + '"><span class="tag">' + esc(tag) + '</span><span class="text">' + esc(t.text) + "</span></label></li>";
  }

  function meter(rate, cls) {
    var w = Math.max(0, Math.min(100, rate * 100));
    return '<div class="meter ' + (cls || "") + '"><span style="width:' + w + '%"></span></div>';
  }

  function nextCatchUp(day) {
    for (var i = 0; i < CATCH_UP_DAYS.length; i++) if (CATCH_UP_DAYS[i] >= day) return CATCH_UP_DAYS[i];
    return null;
  }

  function paceBanner(o) {
    if (o.pace === "not-started") {
      return '<div class="banner not-started">The plan starts ' + esc(prettyDate(PLAN.startDate, { weekday: "long", day: "numeric", month: "long" })) + ". You're looking at Day 1.</div>";
    }
    if (o.today > N) {
      return '<div class="banner on-track">The 15 days are done. Check the Dashboard for your weak spots and keep the daily maintenance routine going.</div>';
    }
    var n = o.carryOver.length;
    if (o.pace === "on-track") return '<div class="banner on-track">On track. Nothing carried over from earlier days.</div>';
    var cu = nextCatchUp(o.today);
    var them = n === 1 ? "it" : "them";
    var where = cu ? " Clear " + them + " in the Day " + cu + " catch-up slot." : " Clear " + them + " in the evening recap before Day 15.";
    if (o.pace === "slightly-behind") return '<div class="banner slightly-behind">' + n + " task" + (n > 1 ? "s" : "") + " carried over." + where + "</div>";
    return '<div class="banner behind">' + n + " tasks behind." + where + " Drop nice-to-haves, but keep the job-search hour.</div>";
  }

  // ---------- views ----------
  function viewToday() {
    var t = todayDay();
    var day = ui.day;
    var d = PLAN.days[day - 1];
    var iso = Metrics.dateForDay(PLAN, day);
    var st = Metrics.dayStats(PLAN, state, day);
    var L = state.log[day] || {};
    var mins = L.minutes || {};
    var o = Metrics.overall(PLAN, state, t);
    var when = day === t ? "Today" : day < t ? "Past" : "Upcoming";

    var html = paceBanner(o);

    html += '<div class="day-head"><h2>Day ' + day + " of " + N + '</h2><span class="tag">' + when + "</span>" +
      '<span class="theme">' + esc(prettyDate(iso)) + " · " + esc(d.theme) + "</span>" +
      '<div class="nav"><button class="btn sm" data-action="day" data-to="' + (day - 1) + '"' + (day <= 1 ? " disabled" : "") + ' aria-label="Previous day">←</button>' +
      '<button class="btn sm" data-action="day" data-to="' + clampDay(t) + '"' + (day === clampDay(t) ? " disabled" : "") + ">Today</button>" +
      '<button class="btn sm" data-action="day" data-to="' + (day + 1) + '"' + (day >= N ? " disabled" : "") + ' aria-label="Next day">→</button></div></div>';

    html += '<div class="grid two"><div class="stack">';

    // Tasks
    html += '<section class="card"><h2>Tasks <span class="sub">· ' + st.tasksDone + "/" + st.tasksTotal + " · build: " + esc(d.build) + "</span></h2>" +
      '<ul class="tasks">' + d.tasks.map(function (x) { return taskItem(x); }).join("") + "</ul></section>";

    // Files
    if (d.files && d.files.length) {
      var root = repoRoot();
      html += '<section class="card"><h2>Your files <span class="sub">· code and save them in VS Code</span></h2><ul class="files">' +
        d.files.map(function (f) {
          var name = f.split("/").slice(-2).join("/");
          return '<li><code title="' + esc(f) + '">' + esc(name) + '</code><span class="links">' +
            (root ? '<a href="' + esc(vscodeLink(root, f)) + '">VS Code</a>' : "") +
            '<a href="' + esc(githubLink(f)) + '" target="_blank" rel="noopener">GitHub</a></span></li>';
        }).join("") + "</ul>" +
        (root ? "" : '<p class="small muted" style="margin:8px 0 0">Set your repo folder at the bottom of this page to get Open in VS Code links.</p>') +
        "</section>";
    }

    // Time blocks
    html += '<section class="card"><h2>Time blocks <span class="sub">· ' + fmt(st.focusMinutes) + " of " + fmt(st.plannedMinutes) + "</span></h2><div class=\"blocks\">";
    PLAN.blocks.forEach(function (b) {
      var logged = Number(mins[b.id]) || 0;
      var running = state.timer && state.timer.day === day && state.timer.block === b.id;
      var total = logged + (running ? elapsedMs() / 60000 : 0);
      var r = total / b.minutes;
      html += '<div class="block-row' + (running ? " running" : "") + '">' +
        '<div class="name">' + esc(b.label) + '<span class="time">' + esc(b.time) + "</span></div>" +
        '<div class="mins"><input type="number" min="0" step="5" inputmode="numeric" value="' + Math.round(logged) + '" data-action="minutes" data-block="' + b.id + '" data-key="min-' + b.id + '" aria-label="Minutes logged for ' + esc(b.label) + '"> / ' + b.minutes + "m</div>" +
        (running
          ? '<button class="btn sm stop" data-action="timer-stop" data-key="tm-' + b.id + '">Stop · <span id="run-elapsed">' + clock(elapsedMs()) + "</span></button>"
          : '<button class="btn sm primary" data-action="timer-start" data-block="' + b.id + '" data-key="tm-' + b.id + '">Start</button>') +
        '<div class="what">' + esc(b.what) + "</div>" +
        meter(r, r > 1.15 ? "over" : r >= 0.85 ? "good" : "") +
        "</div>";
    });
    html += "</div></section></div><div class=\"stack\">";

    // Score
    html += '<section class="card"><h2>Day score</h2><div class="score-big"><span class="n">' + st.score + '</span><span class="muted">/ 100</span></div>' +
      '<div class="score-parts">' +
      "<span>Tasks · 50%</span>" + meter(st.taskRate, st.taskRate >= 1 ? "good" : "") + "<span>" + st.tasksDone + "/" + st.tasksTotal + "</span>" +
      "<span>Focus · 30%</span>" + meter(st.focusRate, st.focusRate >= 0.85 ? "good" : "") + "<span>" + pct(st.focusRate) + "</span>" +
      "<span>Job search · 20%</span>" + meter(st.jobRate, st.jobRate >= 1 ? "good" : "") + "<span>" + pct(st.jobRate) + "</span>" +
      '</div><p class="small muted" style="margin:10px 0 0">60+ keeps your streak going. 75+ is a strong day.</p></section>';

    // Job search
    html += '<section class="card"><h2>Job search</h2><div class="counters">' +
      counter("applications", "Applications", st.applications, PLAN.targets.applicationsPerDay) +
      counter("referrals", "Referral messages", st.referrals, PLAN.targets.referralsPerDay) +
      "</div></section>";

    // Energy + notes
    var energy = Number(L.energy) || 0;
    html += '<section class="card"><h2>Energy and notes</h2><div class="rating" role="group" aria-label="Energy level 1 to 5">';
    for (var i = 1; i <= 5; i++) {
      html += '<button data-action="energy" data-v="' + i + '" data-key="en-' + i + '" aria-pressed="' + (energy === i) + '">' + i + "</button>";
    }
    html += '</div><p class="small muted" style="margin:8px 0">5 lines: what you learned, what was hard, what to revisit.</p>' +
      '<textarea data-action="notes" data-key="notes" aria-label="Notes for day ' + day + '" placeholder="What clicked today? What needs another pass?">' + esc(L.notes || "") + "</textarea></section>";

    // Carry-over
    if (day === clampDay(t) && o.carryOver.length) {
      html += '<section class="card"><h2>Carried over <span class="sub">· ' + o.carryOver.length + "</span></h2><ul class=\"tasks\">" +
        o.carryOver.map(function (c) { return taskItem(c.task, { dayTag: c.day, suffix: "-co" }); }).join("") + "</ul></section>";
    }

    html += "</div></div>";
    return html;
  }

  function counter(field, label, value, target) {
    return '<div class="counter"><div class="label">' + label + '</div><div class="row">' +
      '<button class="btn sm" data-action="count" data-field="' + field + '" data-delta="-1" data-key="c-' + field + '-" aria-label="Decrease ' + label + '"' + (value <= 0 ? " disabled" : "") + ">−</button>" +
      '<span class="num">' + value + "</span>" +
      '<button class="btn sm" data-action="count" data-field="' + field + '" data-delta="1" data-key="c-' + field + '+" aria-label="Increase ' + label + '">+</button>' +
      '<span class="target">target ' + target + "</span></div></div>";
  }

  function barChart(values, opts) {
    var W = 960, H = 200, padL = 34, padR = 8, padT = 16, padB = 24;
    var iw = W - padL - padR, ih = H - padT - padB;
    var max = opts.max;
    var bw = iw / values.length;
    var y = function (v) { return padT + ih - (Math.min(v, max) / max) * ih; };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.label) + '">';
    s += '<g class="grid">';
    opts.ticks.forEach(function (tk) { s += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(tk) + '" y2="' + y(tk) + '"></line>'; });
    s += '</g><g class="axis">';
    opts.ticks.forEach(function (tk) { s += '<text x="' + (padL - 6) + '" y="' + (y(tk) + 4) + '" text-anchor="end">' + opts.tickFormat(tk) + "</text>"; });
    values.forEach(function (_, i) { s += '<text x="' + (padL + bw * i + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + (i + 1) + "</text>"; });
    s += "</g>";
    values.forEach(function (v, i) {
      var x = padL + bw * i + bw * 0.18, w = bw * 0.64;
      var cls = opts.classFor(v, i + 1);
      var h = Math.max(v > 0 ? 2 : 0, padT + ih - y(v));
      if (cls === "future") h = 3;
      s += '<rect class="bar ' + cls + '" x="' + x + '" y="' + (padT + ih - h) + '" width="' + w + '" height="' + h + '" rx="2"><title>Day ' + (i + 1) + ": " + opts.valueFormat(v) + "</title></rect>";
      if (v > 0) s += '<text class="val" x="' + (x + w / 2) + '" y="' + (padT + ih - h - 4) + '" text-anchor="middle">' + opts.valueFormat(v) + "</text>";
    });
    if (opts.ref != null) {
      s += '<line class="ref" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(opts.ref) + '" y2="' + y(opts.ref) + '"></line>';
      s += '<text class="ref-label" x="' + (W - padR) + '" y="' + (y(opts.ref) - 4) + '" text-anchor="end">' + esc(opts.refLabel) + "</text>";
    }
    return s + "</svg>";
  }

  function viewDashboard() {
    var t = todayDay();
    var o = Metrics.overall(PLAN, state, t);
    var through = Math.max(0, Math.min(N, t));
    var dueThroughToday = PLAN.days.slice(0, through).reduce(function (s, d) { return s + d.tasks.length; }, 0);
    var expectedApps = through * PLAN.targets.applicationsPerDay;
    var expectedRefs = through * PLAN.targets.referralsPerDay;
    var planned = Metrics.plannedFocusMinutes(PLAN);

    var html = paceBanner(o);
    html += '<div class="tiles">' +
      tile("Plan progress", pct(o.progress), o.tasksDone + " of " + o.tasksTotal + " tasks · " + dueThroughToday + " due by tonight",
        o.tasksDone >= dueThroughToday ? "good" : o.carryOver.length <= 3 ? "warn" : "bad") +
      tile("Focus efficiency", o.plannedMinutes ? pct(o.focusEfficiency) : "–", fmt(o.focusMinutes) + " of " + fmt(o.plannedMinutes) + " planned",
        o.plannedMinutes ? rateClass(o.focusEfficiency, 0.85, 0.6) : "") +
      tile("Avg day score", through ? o.avgScore : "–", "Target 75+", through ? rateClass(o.avgScore, 75, 50) : "") +
      tile("Streak", o.streak + (o.streak === 1 ? " day" : " days"), "Days scoring 60+", o.streak >= 3 ? "good" : "") +
      tile("Applications", o.applications + " / " + PLAN.targets.applicationsTotal, expectedApps + " expected by tonight",
        through ? rateClass(o.applications / Math.max(1, expectedApps), 1, 0.6) : "") +
      tile("Referrals", o.referrals + " / " + PLAN.targets.referralsTotal, expectedRefs + " expected by tonight",
        through ? rateClass(o.referrals / Math.max(1, expectedRefs), 1, 0.6) : "") +
      "</div>";

    var hours = o.perDay.map(function (x) { return x.focusMinutes / 60; });
    var scores = o.perDay.map(function (x) { return x.score; });

    html += '<div class="grid">';
    html += '<section class="card chart"><h2>Focus hours per day</h2>' +
      barChart(hours, {
        label: "Focus hours logged per day",
        max: Math.max(12, Math.ceil(Math.max.apply(null, hours))),
        ticks: [0, 3, 6, 9, 12],
        tickFormat: function (v) { return v + "h"; },
        valueFormat: function (v) { return v ? v.toFixed(1) : "0"; },
        ref: planned / 60,
        refLabel: "plan " + fmt(planned),
        classFor: function (v, day) {
          if (day > t) return "future";
          var r = v / (planned / 60);
          return r >= 0.85 ? "good" : day < t && r < 0.6 ? "low" : "";
        }
      }) +
      '<div class="legend"><span><i style="background:var(--good)"></i>85%+ of plan</span><span><i style="background:var(--accent)"></i>60–85% or in progress</span><span><i style="background:var(--warn)"></i>under 60%</span></div></section>';

    html += '<section class="card chart"><h2>Day score</h2>' +
      barChart(scores, {
        label: "Daily score out of 100",
        max: 100,
        ticks: [0, 25, 50, 75, 100],
        tickFormat: function (v) { return v; },
        valueFormat: function (v) { return String(v); },
        ref: 75,
        refLabel: "target 75",
        classFor: function (v, day) {
          if (day > t) return "future";
          return v >= 75 ? "good" : day < t && v < 50 ? "low" : "";
        }
      }) + "</section>";
    html += "</div>";

    // Block efficiency
    html += '<section class="card" style="margin-top:16px"><h2>Where the time goes <span class="sub">· ' +
      (t > 1 ? "completed days" : "today so far") + '</span></h2><table><thead><tr><th>Block</th><th class="num">Logged</th><th class="num">Planned</th><th style="width:35%">Efficiency</th><th class="num"></th></tr></thead><tbody>';
    o.blockEfficiency.forEach(function (b) {
      html += "<tr><td>" + esc(b.label) + '</td><td class="num">' + fmt(b.minutes) + '</td><td class="num">' + fmt(b.planned) + "</td><td>" +
        meter(b.rate, b.rate > 1.15 ? "over" : b.rate >= 0.85 ? "good" : "") + '</td><td class="num">' + (b.planned ? pct(b.rate) : "–") + "</td></tr>";
    });
    html += "</tbody></table></section>";

    // Day table
    html += '<section class="card" style="margin-top:16px"><h2>All days <span class="sub">· click a row to open it</span></h2><table><thead><tr><th>Day</th><th>Date</th><th>Theme</th><th class="num">Tasks</th><th class="num">Focus</th><th class="num">Apps</th><th class="num">Score</th></tr></thead><tbody>';
    o.perDay.forEach(function (x) {
      var d = PLAN.days[x.day - 1];
      html += '<tr class="clickable' + (x.day === t ? " today" : "") + '" data-action="open-day" data-to="' + x.day + '" tabindex="0">' +
        "<td>" + x.day + "</td><td>" + esc(prettyDate(Metrics.dateForDay(PLAN, x.day))) + "</td><td>" + esc(d.theme) + "</td>" +
        '<td class="num">' + x.tasksDone + "/" + x.tasksTotal + '</td><td class="num">' + (x.focusMinutes ? fmt(x.focusMinutes) : "–") +
        '</td><td class="num">' + (x.applications || "–") + '</td><td class="num">' + (x.day <= t ? x.score : "–") + "</td></tr>";
    });
    html += "</tbody></table></section>";
    return html;
  }

  function tile(label, value, hint, cls) {
    return '<div class="tile ' + (cls || "") + '"><div class="label">' + esc(label) + '</div><div class="value">' + value + '</div><div class="hint">' + esc(hint) + "</div></div>";
  }

  function viewPlan() {
    var t = todayDay();
    var html = '<section class="card"><h2>Daily schedule</h2><table><thead><tr><th>Time</th><th>Block</th><th>What you do</th><th class="num">Planned</th></tr></thead><tbody>';
    PLAN.blocks.forEach(function (b) {
      html += "<tr><td>" + esc(b.time) + "</td><td>" + esc(b.label) + "</td><td>" + esc(b.what) + '</td><td class="num">' + fmt(b.minutes) + "</td></tr>";
    });
    html += '</tbody></table><p class="small muted" style="margin:10px 0 0">Breaks: 10:30–10:45, lunch 13:00–14:00, walk 16:30–17:00, family 18:00–20:00. ' +
      'Question bank: <a href="' + esc(PLAN.questionBankUrl) + '" target="_blank" rel="noopener">open</a> · Plan doc: <a href="' + esc(PLAN.planDocUrl) + '" target="_blank" rel="noopener">open</a></p></section>';

    html += '<div class="stack" style="margin-top:16px">';
    PLAN.phases.forEach(function (ph) {
      html += '<h3 style="margin:8px 0 0">' + esc(ph.name) + ' <span class="muted small">· Days ' + ph.days[0] + "–" + ph.days[1] + "</span></h3>";
      for (var n = ph.days[0]; n <= ph.days[1]; n++) {
        var d = PLAN.days[n - 1];
        var st = Metrics.dayStats(PLAN, state, n);
        html += '<section class="card day-card"><h3>Day ' + n + " · " + esc(prettyDate(Metrics.dateForDay(PLAN, n))) + " · " + esc(d.theme) +
          (n === t ? ' <span class="tag">Today</span>' : "") + '</h3><div class="meta">Bank sections ' + d.sections.join(", ") + " · Build: " + esc(d.build) +
          " · " + st.tasksDone + "/" + st.tasksTotal + ' done · <button class="btn sm" data-action="open-day" data-to="' + n + '">Open day</button></div>' +
          '<ul class="tasks">' + d.tasks.map(function (x) { return taskItem(x, { suffix: "-p" }); }).join("") + "</ul></section>";
      }
    });
    html += '</div><section class="card" style="margin-top:16px"><h2>Rules</h2><ol class="rules">' +
      PLAN.rules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol></section>";
    return html;
  }

  function viewSections() {
    var rated = 0, sum = 0;
    PLAN.sections.forEach(function (_, i) { var v = Number(state.confidence[i + 1]) || 0; if (v) { rated++; sum += v; } });
    var html = '<div class="tiles">' +
      tile("Avg confidence", rated ? (sum / rated).toFixed(1) + " / 5" : "–", rated + " of 16 sections rated", rated ? rateClass(sum / rated / 5, 0.8, 0.6) : "") +
      tile("Weak spots", String(PLAN.sections.filter(function (_, i) { var v = Number(state.confidence[i + 1]) || 0; return v && v <= 2; }).length), "Sections rated 1–2", "") +
      "</div>";
    html += '<section class="card"><h2>Question-bank sections <span class="sub">· rate after each phase; anything at 1–2 by Day 13 goes on the Day 15 weak-spots list</span></h2>';
    PLAN.sections.forEach(function (name, i) {
      var no = i + 1;
      var v = Number(state.confidence[no]) || 0;
      var days = PLAN.days.filter(function (d) { return d.sections.indexOf(no) !== -1; }).map(function (d) { return d.day; });
      var where = no === 10 || no === 11 ? "Every afternoon" : days.length ? "Days " + days.join(", ") : "";
      html += '<div class="section-row"><span class="no">' + no + "</span><div><div>" + esc(name) + '</div><div class="small muted">' + where + "</div></div>" +
        '<div class="rating" role="group" aria-label="Confidence for ' + esc(name) + '">';
      for (var k = 1; k <= 5; k++) {
        html += '<button data-action="confidence" data-section="' + no + '" data-v="' + k + '" data-key="cf-' + no + "-" + k + '" aria-pressed="' + (v === k) + '">' + k + "</button>";
      }
      html += "</div></div>";
    });
    return html + "</section>";
  }

  var views = { today: viewToday, dashboard: viewDashboard, plan: viewPlan, sections: viewSections };

  function render() {
    var active = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.key : null;
    document.querySelectorAll("nav.tabs button").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.dataset.view === ui.view));
    });
    document.getElementById("view").innerHTML = views[ui.view]();
    if (active) {
      var el = document.querySelector('[data-key="' + active + '"]');
      if (el) el.focus();
    }
    tick();
  }

  // ---------- events ----------
  document.querySelector("nav.tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-view]");
    if (!b) return;
    ui.view = b.dataset.view;
    render();
    window.scrollTo(0, 0);
  });

  var view = document.getElementById("view");

  view.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    var a = el.dataset.action;
    if (a === "day" || a === "open-day") {
      ui.day = clampDay(Number(el.dataset.to));
      if (a === "open-day") { ui.view = "today"; window.scrollTo(0, 0); }
      render();
    } else if (a === "timer-start") {
      startTimer(ui.day, el.dataset.block); render();
    } else if (a === "timer-stop") {
      stopTimer(); render();
    } else if (a === "count") {
      var l = logFor(ui.day);
      l[el.dataset.field] = Math.max(0, (Number(l[el.dataset.field]) || 0) + Number(el.dataset.delta));
      save(); render();
    } else if (a === "energy") {
      var le = logFor(ui.day), v = Number(el.dataset.v);
      le.energy = le.energy === v ? 0 : v;
      save(); render();
    } else if (a === "confidence") {
      var s = el.dataset.section, cv = Number(el.dataset.v);
      state.confidence[s] = Number(state.confidence[s]) === cv ? 0 : cv;
      save(); render();
    }
  });

  view.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("tr[data-action='open-day']")) {
      e.preventDefault();
      e.target.click();
    }
  });

  view.addEventListener("change", function (e) {
    var el = e.target;
    if (el.dataset.action === "task") {
      if (el.checked) state.tasks[el.dataset.id] = true; else delete state.tasks[el.dataset.id];
      save(); render();
    } else if (el.dataset.action === "minutes") {
      logFor(ui.day).minutes[el.dataset.block] = Math.max(0, Number(el.value) || 0);
      save(); render();
    }
  });

  // Notes save as you type, without re-rendering (keeps the cursor in place).
  view.addEventListener("input", function (e) {
    if (e.target.dataset.action === "notes") {
      logFor(ui.day).notes = e.target.value;
      save();
    }
  });

  // ---------- backup ----------
  document.getElementById("export").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "fe-prep-backup-" + Metrics.localISO(new Date()) + ".json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  document.getElementById("import-file").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    file.text().then(function (txt) {
      var data = JSON.parse(txt);
      if (!data || typeof data !== "object" || !data.tasks || !data.log) throw new Error("Not a tracker backup");
      if (!confirm("Replace your current progress with this backup?")) return;
      state = normalize(data);
      save(); render();
    }).catch(function (err) {
      alert("Couldn't import that file: " + err.message);
    }).finally(function () { e.target.value = ""; });
  });

  document.getElementById("reset").addEventListener("click", function () {
    if (!confirm("Delete all progress, time logs and notes? Export a backup first if you might want them.")) return;
    state = normalize({});
    save(); render();
  });

  // Repo folder (only needed on the live site; a local file knows its own path).
  (function () {
    var wrap = document.getElementById("repo-path-wrap");
    var input = document.getElementById("repo-path");
    if (location.protocol === "file:") return;
    wrap.hidden = false;
    input.value = localStorage.getItem(REPO_KEY) || "";
    input.addEventListener("change", function () {
      localStorage.setItem(REPO_KEY, input.value.trim());
      render();
    });
  })();

  // Keep tabs in sync if the tracker is open in two windows.
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) { state = load(); render(); }
  });

  setInterval(tick, 1000);
  render();
})();
