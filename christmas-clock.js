/* Elf Elmer Christmas Clock — year-round local countdown to Dec 25 midnight. */
(function () {
  "use strict";

  var MESSAGES = {
    far: [
      "Fresh workshop coffee, then we tidy the bench.",
      "Sketching new toys while the cocoa cools.",
      "Post-holiday reset: labels, bins, and a quiet radio.",
      "Organizing the good scissors. Yes, they have a home."
    ],
    summer: [
      "Christmas in July! Prototypes on the printer.",
      "Tuning up the elves' gear for the long haul.",
      "A sunny bench day, still thinking about snow.",
      "3D printing tiny sled runners, just because."
    ],
    fall: [
      "Ribbon and wrapping paper duty starts now.",
      "Double-checking the Nice List with a sharp pencil.",
      "Reindeer training laps behind the workshop.",
      "Fall leaves outside, gift tags inside."
    ],
    december: [
      "Crunch time at the bench. Candy cane fuel only.",
      "Sleigh wax and polish, then one more checklist.",
      "The workshop lights stay on a little later.",
      "Elmer packed the spare bells. Twice."
    ],
    week: [
      "Almost launch night. Cookies are warming up.",
      "Double-checking the route, then checking it again.",
      "Final week sparkle: bows, tags, and steady hands.",
      "The Naughty List Patrol is stretching already."
    ],
    eve: [
      "Launch night energy! Track Santa Live with Elmer.",
      "Night Shift Naughty List Patrol is rolling out.",
      "Cookies on the sill, radio on, sleigh in the sky.",
      "Christmas Eve at the bench. Follow the patrol!"
    ],
    merry: [
      "Merry Christmas from the workshop bench!",
      "Gifts delivered, cocoa poured, hearts full.",
      "The patrol is home. Enjoy the quiet magic.",
      "Merry Christmas! Save Elmer a cookie crumb."
    ]
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clock = document.getElementById("xmas-clock");
  if (!clock) return;

  var els = {
    kicker: document.getElementById("xmas-clock-kicker"),
    title: document.getElementById("xmas-clock-title"),
    days: document.getElementById("xmas-days"),
    hours: document.getElementById("xmas-hours"),
    mins: document.getElementById("xmas-mins"),
    secs: document.getElementById("xmas-secs"),
    note: document.getElementById("xmas-note"),
    pop: document.getElementById("xmas-pop")
  };

  var previewNow = null;
  var lastTier = "";
  var msgIndex = 0;
  var popTimer = null;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function parsePreview(raw) {
    if (!raw) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(raw);
    if (!m) {
      var t = Date.parse(raw);
      return isNaN(t) ? null : new Date(t);
    }
    return new Date(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      m[4] ? Number(m[4]) : 12,
      m[5] ? Number(m[5]) : 0,
      m[6] ? Number(m[6]) : 0,
      0
    );
  }

  function currentNow() {
    if (previewNow) {
      var drift = Date.now() - previewNow.startedAt;
      return new Date(previewNow.base.getTime() + drift);
    }
    return new Date();
  }

  function christmasTarget(now) {
    var year = now.getFullYear();
    var target = new Date(year, 11, 25, 0, 0, 0, 0);
    if (now.getMonth() === 11 && now.getDate() >= 26) {
      target = new Date(year + 1, 11, 25, 0, 0, 0, 0);
    } else if (now > target && !(now.getMonth() === 11 && now.getDate() === 25)) {
      target = new Date(year + 1, 11, 25, 0, 0, 0, 0);
    }
    return target;
  }

  function tierFor(now, remainingMs) {
    if (now.getMonth() === 11 && now.getDate() === 25) return "merry";
    if (remainingMs < 86400000) return "eve";
    var days = remainingMs / 86400000;
    if (days < 7) return "week";
    if (days < 30) return "december";
    if (days < 100) return "fall";
    if (days < 300) return "summer";
    return "far";
  }

  function setPop(text, animate) {
    if (!animate || reduceMotion) {
      els.pop.classList.remove("is-out", "is-in");
      els.pop.textContent = text;
      return;
    }
    els.pop.classList.add("is-out");
    window.setTimeout(function () {
      els.pop.textContent = text;
      els.pop.classList.remove("is-out");
      els.pop.classList.add("is-in");
      window.requestAnimationFrame(function () {
        els.pop.classList.remove("is-in");
      });
    }, 280);
  }

  function cycleMessage(tier, animate) {
    var pool = MESSAGES[tier] || MESSAGES.far;
    if (tier !== lastTier) {
      lastTier = tier;
      msgIndex = 0;
    } else {
      msgIndex = (msgIndex + 1) % pool.length;
    }
    setPop(pool[msgIndex], animate);
  }

  function render() {
    var now = currentNow();
    var isMerry = now.getMonth() === 11 && now.getDate() === 25;
    var target = isMerry ? new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0, 0) : christmasTarget(now);
    var remaining = Math.max(0, target.getTime() - now.getTime());
    var totalSec = Math.floor(remaining / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    var tier = tierFor(now, remaining);

    clock.classList.toggle("is-merry", isMerry);
    els.days.textContent = String(days);
    els.hours.textContent = pad(hours);
    els.mins.textContent = pad(mins);
    els.secs.textContent = pad(secs);

    if (isMerry) {
      els.kicker.textContent = "Christmas Day";
      els.title.textContent = "Merry Christmas!";
      els.note.textContent = "Next Christmas starts ticking tomorrow!";
      els.days.textContent = String(days);
    } else {
      els.kicker.textContent = "Christmas Clock";
      els.title.textContent = "Counting down to Christmas morning";
      els.note.textContent = "Until December 25, midnight your time · " + target.getFullYear();
    }

    if (tier !== lastTier) cycleMessage(tier, false);
  }

  var params = new URLSearchParams(location.search);
  var parsed = parsePreview(params.get("clockPreview"));
  if (parsed) previewNow = { base: parsed, startedAt: Date.now() };

  render();
  window.setInterval(render, 1000);
  popTimer = window.setInterval(function () {
    var now = currentNow();
    var remaining = Math.max(0, christmasTarget(now).getTime() - now.getTime());
    cycleMessage(tierFor(now, remaining), true);
  }, 4200);
})();
