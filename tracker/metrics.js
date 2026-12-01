/*
 * Pure functions for dates and efficiency metrics. No DOM access, so they run in Node tests too.
 *
 * State shape (saved in localStorage by app.js):
 * {
 *   tasks:      { "<taskId>": true },
 *   log:        { "<day>": { minutes: { "<blockId>": number }, applications: n, referrals: n, energy: 1-5, notes: "" } },
 *   confidence: { "<sectionNo 1-16>": 0-5 },
 *   timer:      { day, block, startedAt } | null
 * }
 */
var Metrics = (function () {
  var DAY_MS = 24 * 60 * 60 * 1000;

  function parseISO(iso) {
    var p = iso.split("-").map(Number);
    return Date.UTC(p[0], p[1] - 1, p[2]);
  }

  function toISO(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }

  // Local calendar date of a JS Date, as YYYY-MM-DD.
  function localISO(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function dateForDay(plan, day) {
    return toISO(parseISO(plan.startDate) + (day - 1) * DAY_MS);
  }

  // Day number for a date. Can be < 1 (before the plan) or > number of days (after it).
  function dayForDate(plan, iso) {
    return Math.round((parseISO(iso) - parseISO(plan.startDate)) / DAY_MS) + 1;
  }

  function plannedFocusMinutes(plan) {
    return plan.blocks.reduce(function (sum, b) { return b.focus ? sum + b.minutes : sum; }, 0);
  }

  function dayLog(state, day) {
    return (state.log && state.log[day]) || {};
  }

  function focusMinutes(plan, state, day) {
    var mins = dayLog(state, day).minutes || {};
    return plan.blocks.reduce(function (sum, b) { return b.focus ? sum + (Number(mins[b.id]) || 0) : sum; }, 0);
  }

  function clamp01(x) { return Math.max(0, Math.min(1, x)); }

  /*
   * Daily score 0–100:
   *   50% tasks done, 30% focus time vs plan (capped at 100%), 20% job-search target (applications + referrals).
   */
  function dayStats(plan, state, day) {
    var d = plan.days[day - 1];
    var tasks = state.tasks || {};
    var total = d.tasks.length;
    var done = d.tasks.filter(function (t) { return tasks[t.id]; }).length;
    var log = dayLog(state, day);
    var focus = focusMinutes(plan, state, day);
    var planned = plannedFocusMinutes(plan);
    var apps = Number(log.applications) || 0;
    var refs = Number(log.referrals) || 0;
    var taskRate = total ? done / total : 0;
    var focusRate = planned ? focus / planned : 0;
    var jobRate = (clamp01(apps / plan.targets.applicationsPerDay) + clamp01(refs / plan.targets.referralsPerDay)) / 2;
    var score = Math.round(100 * (0.5 * taskRate + 0.3 * clamp01(focusRate) + 0.2 * jobRate));
    return {
      day: day,
      tasksDone: done,
      tasksTotal: total,
      taskRate: taskRate,
      focusMinutes: focus,
      plannedMinutes: planned,
      focusRate: focusRate,
      applications: apps,
      referrals: refs,
      jobRate: jobRate,
      score: score,
      touched: done > 0 || focus > 0 || apps > 0 || refs > 0
    };
  }

  /*
   * Plan-wide numbers as of `today` (a day number; may be outside 1..N).
   * "Completed days" are days before today; today is still in progress.
   */
  function overall(plan, state, today) {
    var n = plan.days.length;
    var tasks = state.tasks || {};
    var lastCompleted = Math.max(0, Math.min(n, today - 1));
    var throughToday = Math.max(0, Math.min(n, today));

    var tasksTotal = 0, tasksDone = 0, carryOver = [];
    plan.days.forEach(function (d) {
      d.tasks.forEach(function (t) {
        tasksTotal++;
        if (tasks[t.id]) tasksDone++;
        else if (d.day <= lastCompleted) carryOver.push({ day: d.day, task: t });
      });
    });

    var perDay = plan.days.map(function (d) { return dayStats(plan, state, d.day); });

    // Focus efficiency over completed days; on Day 1 fall back to today so the number isn't empty.
    var effDays = lastCompleted > 0 ? perDay.slice(0, lastCompleted) : perDay.slice(0, throughToday);
    var actual = effDays.reduce(function (s, x) { return s + x.focusMinutes; }, 0);
    var planned = effDays.length * plannedFocusMinutes(plan);

    var blockEfficiency = plan.blocks.filter(function (b) { return b.focus; }).map(function (b) {
      var spent = effDays.reduce(function (s, x) {
        var m = (dayLog(state, x.day).minutes || {})[b.id];
        return s + (Number(m) || 0);
      }, 0);
      var plan_ = effDays.length * b.minutes;
      return { id: b.id, label: b.label, minutes: spent, planned: plan_, rate: plan_ ? spent / plan_ : 0 };
    });

    var scored = perDay.slice(0, throughToday);
    var avgScore = scored.length ? Math.round(scored.reduce(function (s, x) { return s + x.score; }, 0) / scored.length) : 0;

    // Streak: consecutive days scoring >= 60, counting back from today (today counts only if it already qualifies).
    var streak = 0;
    for (var i = throughToday; i >= 1; i--) {
      var s = perDay[i - 1].score;
      if (s >= 60) streak++;
      else if (i === throughToday && i === today) continue; // today in progress
      else break;
    }

    var applications = perDay.reduce(function (s, x) { return s + x.applications; }, 0);
    var referrals = perDay.reduce(function (s, x) { return s + x.referrals; }, 0);

    var pace;
    if (today < 1) pace = "not-started";
    else if (carryOver.length === 0) pace = "on-track";
    else if (carryOver.length <= 3) pace = "slightly-behind";
    else pace = "behind";

    return {
      today: today,
      tasksTotal: tasksTotal,
      tasksDone: tasksDone,
      progress: tasksTotal ? tasksDone / tasksTotal : 0,
      expectedProgress: n ? throughToday / n : 0,
      carryOver: carryOver,
      pace: pace,
      focusMinutes: actual,
      plannedMinutes: planned,
      focusEfficiency: planned ? actual / planned : 0,
      blockEfficiency: blockEfficiency,
      avgScore: avgScore,
      streak: streak,
      applications: applications,
      referrals: referrals,
      perDay: perDay
    };
  }

  function formatMinutes(m) {
    m = Math.round(m);
    var h = Math.floor(m / 60), r = m % 60;
    if (!h) return r + "m";
    return r ? h + "h " + r + "m" : h + "h";
  }

  return {
    dateForDay: dateForDay,
    dayForDate: dayForDate,
    localISO: localISO,
    plannedFocusMinutes: plannedFocusMinutes,
    focusMinutes: focusMinutes,
    dayStats: dayStats,
    overall: overall,
    formatMinutes: formatMinutes
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Metrics;
