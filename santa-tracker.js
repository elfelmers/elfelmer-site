/* Elf Elmer Santa Tracker — Night Shift Naughty List Patrol
   Pure client-side. Schedule anchors to Dec 24–25 of the active UTC year. */
(function () {
  "use strict";

  var MAP_W = 1000;
  var MAP_H = 500;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var STOPS = [
    { id: "launch", kind: "pole", offset: null, city: "North Pole", region: "Workshop launch pad", lat: 78, lon: 16,
      note: "Harness check complete. Cookie tin strapped in. Elmer is waving from the bench with a fresh Naughty List printout." },
    { id: "utc+14", kind: "zone", offset: 14, city: "Kiritimati", region: "Kiribati", lat: 1.87, lon: -157.43,
      note: "First chimney of the night. The Line Islands get Christmas before anybody else, and Elmer already stamped the patrol sheet." },
    { id: "utc+13", kind: "zone", offset: 13, city: "Nukuʻalofa", region: "Tonga", lat: -21.14, lon: -175.2,
      note: "Warm night air over Tonga. Santa is humming, the reindeer are focused, and the workshop radio is playing tiny bells." },
    { id: "utc+12", kind: "zone", offset: 12, city: "Auckland", region: "New Zealand", lat: -36.85, lon: 174.76,
      note: "Auckland chimneys coming up. Elmer marked this stop with a gold star because the cookies here are legendary." },
    { id: "utc+11", kind: "zone", offset: 11, city: "Nouméa", region: "New Caledonia", lat: -22.28, lon: 166.46,
      note: "Island hopping on UTC+11. Patrol note: keep the toy sack dry and the cocoa thermos full." },
    { id: "utc+10", kind: "zone", offset: 10, city: "Sydney", region: "Australia", lat: -33.87, lon: 151.21,
      note: "Sydney Harbour lights below. Santa is making the big Aussie drop while Elmer updates the Nice List tally." },
    { id: "utc+9", kind: "zone", offset: 9, city: "Tokyo", region: "Japan", lat: 35.68, lon: 139.65,
      note: "Tokyo rooftops, neat as a workshop pegboard. Elmer says the wrapping paper here is museum quality." },
    { id: "utc+8", kind: "zone", offset: 8, city: "Beijing", region: "China", lat: 39.9, lon: 116.41,
      note: "Midnight over Beijing. This is the Asia rush hour of the patrol, and the sleigh GPS is purring." },
    { id: "utc+7", kind: "zone", offset: 7, city: "Bangkok", region: "Thailand", lat: 13.76, lon: 100.5,
      note: "Bangkok next. Elmer packed extra ribbon because this time zone loves a tidy bow." },
    { id: "utc+6", kind: "zone", offset: 6, city: "Dhaka", region: "Bangladesh", lat: 23.81, lon: 90.41,
      note: "Crossing into UTC+6. The patrol log says: smile, deliver, cocoa, repeat." },
    { id: "utc+5", kind: "zone", offset: 5, city: "Karachi", region: "Pakistan", lat: 24.86, lon: 67.01,
      note: "Karachi on the night shift. Elmer double-checked the list twice, then once more for luck." },
    { id: "utc+4", kind: "zone", offset: 4, city: "Dubai", region: "United Arab Emirates", lat: 25.2, lon: 55.27,
      note: "Dubai towers make excellent sleigh landmarks. Santa is right on the workshop timetable." },
    { id: "utc+3", kind: "zone", offset: 3, city: "Moscow", region: "Russia", lat: 55.76, lon: 37.62,
      note: "Snow on the Moscow roofs. Reindeer approve. Elmer added a note: extra mittens for the return flight." },
    { id: "utc+2", kind: "zone", offset: 2, city: "Cairo", region: "Egypt", lat: 30.04, lon: 31.24,
      note: "Cairo night delivery. The Nile is a silver ribbon, and the toy sack is still impressively full." },
    { id: "utc+1", kind: "zone", offset: 1, city: "Paris", region: "France", lat: 48.86, lon: 2.35,
      note: "Paris chimneys, very photogenic. Elmer would like it known that he packed the fancy gift tags." },
    { id: "utc+0", kind: "zone", offset: 0, city: "London", region: "United Kingdom", lat: 51.51, lon: -0.13,
      note: "Greenwich midnight. The workshop clock and Santa's watch finally agree, which Elmer finds deeply satisfying." },
    { id: "utc-1", kind: "zone", offset: -1, city: "Ponta Delgada", region: "Azores", lat: 37.74, lon: -25.68,
      note: "Atlantic islands on UTC−1. Short stop, tidy work, back into the clouds." },
    { id: "utc-2", kind: "zone", offset: -2, city: "Fernando de Noronha", region: "Brazil", lat: -3.85, lon: -32.42,
      note: "Ocean stop on UTC−2. Elmer logged one cookie sampled and zero crumbs in the cockpit." },
    { id: "utc-3", kind: "zone", offset: -3, city: "Rio de Janeiro", region: "Brazil", lat: -22.91, lon: -43.17,
      note: "Rio is glowing. Santa is delivering with a little extra jingle, per Elmer's request." },
    { id: "utc-4", kind: "zone", offset: -4, city: "Halifax", region: "Canada", lat: 44.65, lon: -63.58,
      note: "Halifax and the Atlantic coast. Cold air, warm kitchens, perfect patrol weather." },
    { id: "utc-5", kind: "zone", offset: -5, city: "New York", region: "United States", lat: 40.71, lon: -74.01,
      note: "New York midnight. Elmer is on the radio reminding Santa that the fire escapes count as chimneys if you believe." },
    { id: "utc-6", kind: "zone", offset: -6, city: "Chicago", region: "United States", lat: 41.88, lon: -87.63,
      note: "Chicago wind is no match for eight tiny reindeer and one determined elf dispatcher." },
    { id: "utc-7", kind: "zone", offset: -7, city: "Denver", region: "United States", lat: 39.74, lon: -104.99,
      note: "Mile-high drop. Santa climbed, delivered, and still had time to wave at the workshop webcam." },
    { id: "utc-8", kind: "zone", offset: -8, city: "Los Angeles", region: "United States", lat: 34.05, lon: -118.24,
      note: "West Coast patrol. Elmer queued the last-call Nice List and a fresh plate of cookies." },
    { id: "utc-9", kind: "zone", offset: -9, city: "Anchorage", region: "Alaska", lat: 61.22, lon: -149.9,
      note: "Alaska knows snow. Santa feels right at home, and the sleigh runners barely notice." },
    { id: "utc-10", kind: "zone", offset: -10, city: "Honolulu", region: "Hawaii", lat: 21.31, lon: -157.86,
      note: "Aloha, Honolulu. Palm trees, midnight surf, and a very careful landing on a lanai." },
    { id: "utc-11", kind: "zone", offset: -11, city: "Pago Pago", region: "American Samoa", lat: -14.28, lon: -170.7,
      note: "Almost the last bells. Elmer is already warming the workshop kettle for the debrief." },
    { id: "utc-12", kind: "zone", offset: -12, city: "Baker Island", region: "U.S. Minor Outlying Islands", lat: 0.19, lon: -176.48,
      note: "Final time zone. Baker Island gets the last gifts of Christmas, then it's home to the Pole." },
    { id: "return", kind: "pole", offset: null, city: "North Pole", region: "Workshop hangar", lat: 78, lon: 16,
      note: "Sleigh parked, list filed, cocoa poured. Night Shift Naughty List Patrol is complete." }
  ];

  var ZONE_STOPS = STOPS.filter(function (s) { return s.kind === "zone"; });

  function pad(n) { return String(n).padStart(2, "0"); }

  function activeYear(now) {
    var y = now.getUTCFullYear();
    // Early January still belongs to the Christmas that just finished.
    if (now.getUTCMonth() === 0 && now.getUTCDate() <= 6) return y - 1;
    return y;
  }

  function missionForYear(year) {
    // Local midnight at UTC+14 is 10:00 UTC on Dec 24.
    // Local midnight at UTC-12 is 12:00 UTC on Dec 25.
    var firstMidnight = Date.UTC(year, 11, 24, 10, 0, 0);
    var lastMidnight = Date.UTC(year, 11, 25, 12, 0, 0);
    return {
      year: year,
      prepStart: Date.UTC(year, 11, 24, 0, 0, 0),
      launch: Date.UTC(year, 11, 24, 8, 0, 0),
      firstMidnight: firstMidnight,
      lastMidnight: lastMidnight,
      lastZoneEnd: lastMidnight + 3600000,
      home: Date.UTC(year, 11, 25, 15, 0, 0),
      seasonEnd: Date.UTC(year, 11, 26, 0, 0, 0),
      scrubStart: Date.UTC(year, 11, 24, 6, 0, 0),
      scrubEnd: Date.UTC(year, 11, 25, 16, 0, 0)
    };
  }

  function zoneStartMs(mission, offset) {
    return mission.firstMidnight + (14 - offset) * 3600000;
  }

  function formatOffset(offset) {
    if (offset === null || offset === undefined) return "North Pole";
    if (offset === 0) return "UTC+0";
    return offset > 0 ? "UTC+" + offset : "UTC−" + Math.abs(offset);
  }

  function localParts(ms, offsetHours) {
    var shifted = new Date(ms + offsetHours * 3600000);
    return {
      h: shifted.getUTCHours(),
      m: shifted.getUTCMinutes(),
      s: shifted.getUTCSeconds(),
      day: shifted.getUTCDate(),
      month: shifted.getUTCMonth(),
      year: shifted.getUTCFullYear()
    };
  }

  function formatLocal(ms, offsetHours) {
    var p = localParts(ms, offsetHours || 0);
    return pad(p.h) + ":" + pad(p.m) + ":" + pad(p.s);
  }

  function formatLocalDate(ms, offsetHours) {
    var p = localParts(ms, offsetHours || 0);
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[p.month] + " " + p.day + ", " + formatLocal(ms, offsetHours);
  }

  function formatViewer(ms) {
    try {
      return new Date(ms).toLocaleString(undefined, {
        weekday: "short", month: "short", day: "numeric",
        hour: "numeric", minute: "2-digit", second: "2-digit"
      });
    } catch (e) {
      return new Date(ms).toISOString();
    }
  }

  function formatCountdown(ms) {
    if (ms <= 0) return "00:00:00";
    var total = Math.floor(ms / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    if (h > 48) {
      var d = Math.floor(h / 24);
      h = h % 24;
      return d + "d " + pad(h) + ":" + pad(m) + ":" + pad(s);
    }
    return pad(h) + ":" + pad(m) + ":" + pad(s);
  }

  function project(lat, lon) {
    return {
      x: ((lon + 180) / 360) * MAP_W,
      y: ((90 - lat) / 180) * MAP_H
    };
  }

  function lerp(a, b, t) { return a + (b - a) * t; }

  function lerpLon(a, b, t) {
    var d = b - a;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    var lon = a + d * t;
    if (lon > 180) lon -= 360;
    if (lon < -180) lon += 360;
    return lon;
  }

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function getState(nowMs, mission) {
    var zones = ZONE_STOPS;
    var i;
    if (nowMs < mission.launch) {
      return {
        phase: "prep",
        status: "Prepping at the North Pole",
        statusClass: "prep",
        current: STOPS[0],
        next: STOPS[1],
        zoneIndex: 0,
        visitedCount: 0,
        progressLabel: "0 / 27",
        flightT: 0,
        from: STOPS[0],
        to: STOPS[0]
      };
    }
    if (nowMs < mission.firstMidnight) {
      var tLaunch = (nowMs - mission.launch) / (mission.firstMidnight - mission.launch);
      return {
        phase: "flight",
        status: "In flight / Delivering gifts",
        statusClass: "flight",
        current: STOPS[0],
        next: STOPS[1],
        zoneIndex: 0,
        visitedCount: 0,
        progressLabel: "0 / 27",
        flightT: tLaunch,
        from: STOPS[0],
        to: STOPS[1]
      };
    }
    if (nowMs < mission.lastZoneEnd) {
      var elapsed = nowMs - mission.firstMidnight;
      var idx = clamp(Math.floor(elapsed / 3600000), 0, 26);
      var start = mission.firstMidnight + idx * 3600000;
      var t = (nowMs - start) / 3600000;
      var current = zones[idx];
      var next = idx < 26 ? zones[idx + 1] : STOPS[STOPS.length - 1];
      return {
        phase: "flight",
        status: "In flight / Delivering gifts",
        statusClass: "flight",
        current: current,
        next: next,
        zoneIndex: idx + 1,
        visitedCount: idx,
        progressLabel: (idx + 1) + " / 27",
        flightT: t,
        from: current,
        to: next
      };
    }
    if (nowMs < mission.home) {
      var tHome = (nowMs - mission.lastZoneEnd) / (mission.home - mission.lastZoneEnd);
      return {
        phase: "return",
        status: "In flight / Delivering gifts",
        statusClass: "flight",
        current: zones[26],
        next: STOPS[STOPS.length - 1],
        zoneIndex: 27,
        visitedCount: 27,
        progressLabel: "27 / 27",
        flightT: tHome,
        from: zones[26],
        to: STOPS[STOPS.length - 1]
      };
    }
    return {
      phase: "done",
      status: "Mission complete — back at the North Pole",
      statusClass: "done",
      current: STOPS[STOPS.length - 1],
      next: null,
      zoneIndex: 27,
      visitedCount: 27,
      progressLabel: "27 / 27",
      flightT: 1,
      from: STOPS[STOPS.length - 1],
      to: STOPS[STOPS.length - 1]
    };
  }

  function sleighLatLon(state) {
    var t = state.flightT;
    if (state.phase === "prep" || state.phase === "done") {
      return { lat: state.current.lat, lon: state.current.lon };
    }
    return {
      lat: lerp(state.from.lat, state.to.lat, t),
      lon: lerpLon(state.from.lon, state.to.lon, t)
    };
  }

  function giftsDelivered(nowMs, mission) {
    if (nowMs < mission.launch) return 0;
    if (nowMs >= mission.home) return 1987654321;
    var span = mission.home - mission.launch;
    var t = clamp((nowMs - mission.launch) / span, 0, 1);
    var eased = t * t * (3 - 2 * t);
    return Math.floor(eased * 1987654321);
  }

  function cookiesSampled(nowMs, mission) {
    if (nowMs < mission.firstMidnight) return nowMs >= mission.launch ? 2 : 0;
    if (nowMs >= mission.home) return 86;
    var zonesDone = clamp(Math.floor((nowMs - mission.firstMidnight) / 3600000) + 1, 0, 27);
    return 4 + zonesDone * 3;
  }

  function nightPath(ms) {
    var date = new Date(ms);
    var start = Date.UTC(date.getUTCFullYear(), 0, 0);
    var day = (ms - start) / 86400000;
    var decl = -23.44 * Math.cos((2 * Math.PI / 365) * (day + 10)) * Math.PI / 180;
    var utcH = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    var subLon = -15 * (utcH - 12);
    var pts = [];
    var x, lon, lat, y;
    for (x = 0; x <= MAP_W; x += 8) {
      lon = (x / MAP_W) * 360 - 180;
      var ha = (lon - subLon) * Math.PI / 180;
      lat = Math.atan(-Math.cos(ha) / Math.tan(decl || 0.0001)) * 180 / Math.PI;
      if (!isFinite(lat)) lat = decl > 0 ? -90 : 90;
      y = ((90 - lat) / 180) * MAP_H;
      pts.push(x.toFixed(1) + "," + y.toFixed(1));
    }
    var northNight = decl < 0;
    if (northNight) {
      return "M0,0 L" + MAP_W + ",0 L" + pts.reverse().join(" L") + " Z";
    }
    return "M0," + MAP_H + " L" + MAP_W + "," + MAP_H + " L" + pts.reverse().join(" L") + " Z";
  }

  function bandRects(offset) {
    var rects = [];
    var center, left, right, x, w;
    if (offset >= -12 && offset <= 12) {
      center = offset * 15;
      left = center - 7.5;
      right = center + 7.5;
    } else if (offset === 13) {
      left = 172.5; right = 180;
      rects.push({ x: ((-180 + 180) / 360) * MAP_W, w: (7.5 / 360) * MAP_W });
    } else if (offset === 14) {
      left = -165; right = -150;
    } else {
      return rects;
    }
    if (offset === 13) {
      x = ((left + 180) / 360) * MAP_W;
      w = ((right - left) / 360) * MAP_W;
      rects.push({ x: x, w: w });
      return rects;
    }
    if (left < -180) {
      rects.push({ x: 0, w: ((left + 360 + 180) / 360) * MAP_W });
      left = -180;
    }
    if (right > 180) {
      rects.push({ x: ((left + 180) / 360) * MAP_W, w: ((180 - left) / 360) * MAP_W });
      rects.push({ x: 0, w: ((right - 180) / 360) * MAP_W });
      return rects;
    }
    x = ((left + 180) / 360) * MAP_W;
    w = ((right - left) / 360) * MAP_W;
    rects.push({ x: x, w: w });
    return rects;
  }

  function pathFromStops(stops) {
    if (!stops.length) return "";
    var d = [];
    var prev = null;
    stops.forEach(function (s) {
      var p = project(s.lat, s.lon);
      if (!prev) {
        d.push("M" + p.x.toFixed(1) + "," + p.y.toFixed(1));
      } else if (Math.abs(s.lon - prev.lon) > 180) {
        var edgeX = prev.lon > 0 ? MAP_W : 0;
        var otherX = prev.lon > 0 ? 0 : MAP_W;
        d.push("L" + edgeX + "," + p.y.toFixed(1));
        d.push("M" + otherX + "," + p.y.toFixed(1));
        d.push("L" + p.x.toFixed(1) + "," + p.y.toFixed(1));
      } else {
        d.push("L" + p.x.toFixed(1) + "," + p.y.toFixed(1));
      }
      prev = s;
    });
    return d.join(" ");
  }

  function $(id) { return document.getElementById(id); }

  var els = {};
  var landLoaded = false;
  var selectedId = null;
  var live = true;
  var previewMs = null;
  var playing = false;
  var playSpeed = 60;
  var lastFrame = 0;
  var mission = missionForYear(activeYear(new Date()));
  var tickTimer = null;

  function nowMs() {
    if (!live && previewMs !== null) return previewMs;
    var params = new URLSearchParams(location.search);
    var at = params.get("at");
    if (live && at) {
      var parsed = Date.parse(at);
      if (!isNaN(parsed)) return parsed;
    }
    return Date.now();
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function stopById(id) {
    for (var i = 0; i < STOPS.length; i++) if (STOPS[i].id === id) return STOPS[i];
    return STOPS[0];
  }

  function stopStatus(stop, state, ms) {
    if (stop.kind === "pole" && stop.id === "launch") {
      if (state.phase === "prep") return "here";
      return "visited";
    }
    if (stop.kind === "pole" && stop.id === "return") {
      if (state.phase === "done") return "here";
      if (state.phase === "return") return "next";
      return "upcoming";
    }
    var start = zoneStartMs(mission, stop.offset);
    if (state.current && state.current.id === stop.id && state.phase === "flight" && ms >= mission.firstMidnight) return "here";
    if (ms >= start + 3600000) return "visited";
    if (state.next && state.next.id === stop.id) return "next";
    if (ms < start) return "upcoming";
    return "visited";
  }

  function renderTimeline(state, ms) {
    var html = STOPS.map(function (stop) {
      var st = stopStatus(stop, state, ms);
      var label = st === "here" ? "Here Now" : st === "next" ? "Next" : st === "visited" ? "Visited" : "Upcoming";
      var cls = "tz-btn " + (st === "here" ? "active" : st) + (selectedId === stop.id ? " selected" : "");
      var when = stop.kind === "zone" ? formatOffset(stop.offset) : (stop.id === "launch" ? "Launch" : "Return");
      return '<button type="button" class="' + cls + '" data-stop="' + stop.id + '">' +
        '<span class="off">' + when + "</span>" +
        '<span class="who"><b>' + stop.city + "</b><small>" + stop.region + "</small></span>" +
        '<span class="pill">' + label + "</span></button>";
    }).join("");
    els.timeline.innerHTML = html;
    var activeBtn = els.timeline.querySelector(".tz-btn.active");
    var activeId = activeBtn ? activeBtn.getAttribute("data-stop") : "";
    if (activeBtn && activeId !== els.timeline.dataset.active) {
      els.timeline.dataset.active = activeId;
      var top = activeBtn.offsetTop - els.timeline.clientHeight / 2 + activeBtn.clientHeight / 2;
      els.timeline.scrollTop = Math.max(0, top);
    }
  }

  function renderLog(state, ms) {
    var entries = [];
    if (ms >= mission.launch) {
      entries.push({ t: mission.launch, title: "Launch", text: STOPS[0].note, now: state.phase === "flight" && ms < mission.firstMidnight });
    } else {
      entries.push({ t: mission.prepStart, title: "Workshop prep", text: "Elmer is oiling the sleigh runners and lining up cocoa mugs. Santa has not left the Pole yet.", now: true });
    }
    ZONE_STOPS.forEach(function (stop) {
      var start = zoneStartMs(mission, stop.offset);
      if (ms >= start) {
        entries.push({
          t: start,
          title: formatOffset(stop.offset) + " · " + stop.city,
          text: stop.note,
          now: state.current && state.current.id === stop.id && state.phase === "flight"
        });
      }
    });
    if (ms >= mission.home) {
      entries.push({ t: mission.home, title: "Back at the North Pole", text: STOPS[STOPS.length - 1].note, now: true });
    }
    entries.reverse();
    els.log.innerHTML = entries.map(function (e) {
      return '<li class="' + (e.now ? "now" : "") + '"><time>' + formatViewer(e.t) + " · " + e.title + "</time><p>" + e.text + "</p></li>";
    }).join("");
  }

  function renderStopPanel(stop, state, ms) {
    var st = stopStatus(stop, state, ms);
    var badge = st === "here" ? "Here Now" : st === "next" ? "Next" : st === "visited" ? "Visited" : "Upcoming";
    var badgeClass = st === "here" ? "here" : st === "next" ? "next" : st === "upcoming" ? "upcoming" : "";
    var offset = stop.kind === "zone" ? stop.offset : 1;
    var eta;
    if (stop.kind === "zone") {
      var start = zoneStartMs(mission, stop.offset);
      eta = (ms >= start ? "Visited / arrived " : "ETA ") + formatLocalDate(start, stop.offset) + " local · " + formatViewer(start) + " your time";
    } else if (stop.id === "launch") {
      eta = "Launch " + formatViewer(mission.launch) + " your time";
    } else {
      eta = "Homecoming " + formatViewer(mission.home) + " your time";
    }
    els.stopPanel.innerHTML =
      '<span class="badge ' + badgeClass + '">' + badge + "</span>" +
      "<h3>" + stop.city + "</h3>" +
      "<p><b>" + stop.region + "</b> · " + formatOffset(stop.offset) +
      (stop.kind === "zone" ? " · local time " + formatLocal(ms, stop.offset) : "") + "</p>" +
      "<p>" + eta + "</p>" +
      '<p class="patrol-note">' + stop.note + "</p>";
  }

  function ensureMap() {
    var svg = els.map;
    if (svg.dataset.ready) return;
    svg.setAttribute("viewBox", "0 0 " + MAP_W + " " + MAP_H);
    svg.innerHTML =
      '<rect class="ocean" width="1000" height="500"></rect>' +
      '<g class="bands"></g>' +
      '<g class="land-slot"></g>' +
      '<path class="night"></path>' +
      '<path class="trail-ahead"></path>' +
      '<path class="trail-done"></path>' +
      '<g class="stops"></g>' +
      '<g class="sleigh" transform="translate(0 0)"><g class="bob">' +
      '<ellipse cx="0" cy="6" rx="11" ry="3" fill="#0006"></ellipse>' +
      '<path d="M-12 2 Q-8 -6 0 -5 Q10 -6 13 1 L10 5 L-10 5 Z" fill="#d62839" stroke="#fff8e7" stroke-width="1"></path>' +
      '<circle cx="6" cy="-6" r="3.2" fill="#fff8e7"></circle>' +
      '<path d="M4 -9 Q8 -14 12 -8" fill="none" stroke="#d62839" stroke-width="2" stroke-linecap="round"></path>' +
      '<circle cx="12.5" cy="-7.2" r="1.5" fill="#f4c542"></circle>' +
      "</g></g>";
    svg.dataset.ready = "1";

    var bands = svg.querySelector(".bands");
    for (var off = 14; off >= -12; off--) {
      bandRects(off).forEach(function (r, i) {
        var rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("class", "band upcoming");
        rect.setAttribute("data-offset", String(off));
        rect.setAttribute("x", r.x.toFixed(2));
        rect.setAttribute("y", "0");
        rect.setAttribute("width", Math.max(r.w, 0.8).toFixed(2));
        rect.setAttribute("height", "500");
        bands.appendChild(rect);
      });
    }

    var stopsG = svg.querySelector(".stops");
    STOPS.forEach(function (stop) {
      if (stop.id === "return") return;
      var p = project(stop.lat, stop.lon);
      var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "stop upcoming");
      g.setAttribute("data-stop", stop.id);
      g.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")");
      g.innerHTML = '<circle class="halo" r="9"></circle><circle class="pin" r="4.2"></circle>' +
        '<text x="7" y="-7">' + stop.city + "</text>";
      g.addEventListener("click", function () { selectStop(stop.id); });
      stopsG.appendChild(g);
    });

    fetch("/assets/world-land.svg")
      .then(function (r) { if (!r.ok) throw new Error("map missing"); return r.text(); })
      .then(function (txt) {
        var doc = new DOMParser().parseFromString(txt, "image/svg+xml");
        var land = doc.querySelector(".land") || doc.querySelector("g");
        if (land) svg.querySelector(".land-slot").appendChild(document.importNode(land, true));
        landLoaded = true;
      })
      .catch(function () {
        landLoaded = false;
      });
  }

  function updateMap(state, ms) {
    var svg = els.map;
    var currentOff = state.current && state.current.kind === "zone" ? state.current.offset : null;
    svg.querySelectorAll(".band").forEach(function (rect) {
      var off = Number(rect.getAttribute("data-offset"));
      rect.classList.remove("visited", "active", "upcoming");
      if (state.phase === "prep" || (state.phase === "flight" && ms < mission.firstMidnight)) {
        rect.classList.add("upcoming");
      } else if (state.phase === "done" || state.phase === "return") {
        rect.classList.add("visited");
      } else if (currentOff !== null && off === currentOff) {
        rect.classList.add("active");
      } else if (currentOff !== null && off > currentOff) {
        rect.classList.add("visited");
      } else {
        rect.classList.add("upcoming");
      }
    });

    svg.querySelector(".night").setAttribute("d", nightPath(ms));

    var visitedStops = [];
    var aheadStops = [];
    STOPS.forEach(function (stop) {
      var st = stopStatus(stop, state, ms);
      if (st === "visited" || st === "here") visitedStops.push(stop);
      if (st === "here" || st === "next" || st === "upcoming") aheadStops.push(stop);
    });
    if (state.phase === "prep") {
      visitedStops = [];
      aheadStops = STOPS.slice();
    }
    svg.querySelector(".trail-done").setAttribute("d", pathFromStops(visitedStops));
    svg.querySelector(".trail-ahead").setAttribute("d", pathFromStops(aheadStops));

    svg.querySelectorAll(".stop").forEach(function (g) {
      var stop = stopById(g.getAttribute("data-stop"));
      var st = stopStatus(stop, state, ms);
      g.setAttribute("class", "stop " + (st === "here" ? "active" : st) + (selectedId === stop.id ? " selected" : ""));
    });

    var pos = sleighLatLon(state);
    var xy = project(pos.lat, pos.lon);
    svg.querySelector(".sleigh").setAttribute("transform", "translate(" + xy.x.toFixed(1) + " " + xy.y.toFixed(1) + ")");
  }

  function selectStop(id) {
    selectedId = id;
    render();
    var btn = els.timeline.querySelector('[data-stop="' + id + '"]');
    if (btn) btn.focus({ preventScroll: true });
  }

  function render() {
    var ms = nowMs();
    mission = missionForYear(activeYear(new Date(ms)));
    var state = getState(ms, mission);
    var inspect = selectedId ? stopById(selectedId) : (state.current || STOPS[0]);

    els.statusBadge.textContent = state.status;
    els.statusBadge.className = "status-badge " + state.statusClass;

    var loc = state.current;
    var locOffset = loc.kind === "zone" ? loc.offset : 1;
    setText("loc-city", loc.city);
    setText("loc-region", loc.region + " · " + formatOffset(loc.offset));
    setText("loc-time", loc.kind === "zone" ? formatLocal(ms, loc.offset) + " local" : formatLocal(ms, 1) + " workshop time");
    setText("progress", state.progressLabel);
    setText("gifts", giftsDelivered(ms, mission).toLocaleString());
    setText("cookies", String(cookiesSampled(ms, mission)));

    if (state.next) {
      var nextStart = state.next.kind === "zone" ? zoneStartMs(mission, state.next.offset) :
        (state.next.id === "return" ? mission.home : mission.launch);
      if (state.phase === "prep") nextStart = mission.launch;
      setText("next-city", state.next.city + " · " + state.next.region);
      setText("next-offset", formatOffset(state.next.offset));
      setText("countdown", formatCountdown(nextStart - ms));
      setText("next-you", formatViewer(nextStart));
      setText("next-local", state.next.kind === "zone" ? formatLocalDate(nextStart, state.next.offset) + " local" : formatViewer(nextStart));
    } else {
      setText("next-city", "North Pole workshop");
      setText("next-offset", "Home");
      setText("countdown", "00:00:00");
      setText("next-you", "Mission complete");
      setText("next-local", "Cocoa is served");
    }

    setText("clock-readout", (live ? "Live workshop clock · " : "Preview clock · ") + formatViewer(ms) + " · " + new Date(ms).toISOString().replace(".000", ""));
    els.mode.textContent = live ? "Live" : "Preview";
    els.mode.classList.toggle("is-live", live);

    var sliderVal = clamp((ms - mission.scrubStart) / (mission.scrubEnd - mission.scrubStart), 0, 1);
    if (document.activeElement !== els.slider) els.slider.value = String(Math.round(sliderVal * 1000));

    renderStopPanel(inspect, state, ms);
    renderTimeline(state, ms);
    renderLog(state, ms);
    updateMap(state, ms);
  }

  function enterPreview(ms) {
    live = false;
    previewMs = ms;
    playing = false;
    els.play.textContent = "Play";
  }

  function backToLive() {
    live = true;
    previewMs = null;
    playing = false;
    els.play.textContent = "Play";
    var url = new URL(location.href);
    url.searchParams.delete("at");
    history.replaceState({}, "", url.pathname + url.search);
    render();
  }

  function onPlay() {
    if (live) {
      live = false;
      previewMs = nowMs();
    }
    playing = !playing;
    els.play.textContent = playing ? "Pause" : "Play";
    lastFrame = performance.now();
  }

  function frame(ts) {
    if (playing && !live) {
      var dt = Math.min(0.1, (ts - lastFrame) / 1000);
      lastFrame = ts;
      previewMs += dt * playSpeed * 1000;
      if (previewMs > mission.scrubEnd) {
        previewMs = mission.scrubEnd;
        playing = false;
        els.play.textContent = "Play";
      }
      render();
    }
    requestAnimationFrame(frame);
  }

  function bind() {
    els.map = $("tracker-map");
    els.timeline = $("timeline");
    els.log = $("patrol-log");
    els.stopPanel = $("stop-panel");
    els.statusBadge = $("status-badge");
    els.slider = $("scrub-slider");
    els.play = $("scrub-play");
    els.speed = $("scrub-speed");
    els.liveBtn = $("scrub-live");
    els.mode = $("scrub-mode");
    els.clock = $("clock-readout");

    ensureMap();

    els.timeline.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-stop]");
      if (btn) selectStop(btn.getAttribute("data-stop"));
    });

    els.slider.addEventListener("input", function () {
      var t = mission.scrubStart + (Number(els.slider.value) / 1000) * (mission.scrubEnd - mission.scrubStart);
      enterPreview(t);
      render();
    });
    els.play.addEventListener("click", onPlay);
    els.speed.addEventListener("click", function () {
      playSpeed = playSpeed === 60 ? 240 : playSpeed === 240 ? 720 : 60;
      els.speed.textContent = playSpeed === 60 ? "Speed 1×" : playSpeed === 240 ? "Speed 4×" : "Speed 12×";
    });
    els.liveBtn.addEventListener("click", backToLive);

    var params = new URLSearchParams(location.search);
    if (params.get("at")) {
      var parsed = Date.parse(params.get("at"));
      if (!isNaN(parsed)) enterPreview(parsed);
    } else {
      var today = new Date();
      var y = activeYear(today);
      var m = missionForYear(y);
      var n = today.getTime();
      live = n >= Date.UTC(y, 11, 24, 0, 0, 0) && n < Date.UTC(y, 11, 26, 0, 0, 0);
      if (!live) {
        previewMs = n < m.scrubStart ? m.scrubStart : (n > m.home ? m.home : n);
      }
    }

    render();
    tickTimer = setInterval(function () {
      if (live || !playing) render();
    }, 1000);
    if (!reduceMotion) requestAnimationFrame(frame);
    else {
      setInterval(function () {
        if (playing && !live) {
          previewMs += playSpeed * 250;
          render();
        }
      }, 250);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
