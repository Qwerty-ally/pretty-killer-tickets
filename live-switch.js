// LIVE SWITCH: on Sunday, February 28, 2027 at noon Eastern (EST = UTC-5) the Pretty Killer era is over.
// From then on, every page of this site shows a LIVE message and sends people to the LIVE site after 3 seconds.
(function(){
  var SWITCH_AT = Date.parse("2027-02-28T12:00:00-05:00");
  var GO_TO = "https://qwerty-ally.github.io/live-tickets/";
  var NAME = "Pretty Killer tickets";
  var done = false;
  function show(){
    if (done) return; done = true;
    var css = "#live-switch{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:24px;text-align:center;color:#f8f2f3;font:16px/1.5 system-ui,sans-serif;" +
      "background:radial-gradient(ellipse 60% 46% at 50% 40%,rgba(255,32,56,.35),transparent 72%),linear-gradient(to bottom,rgba(0,0,0,.2),rgba(0,0,0,.75)),repeating-linear-gradient(90deg,#0f0204 0,#3d060d 2.2%,#6a0b16 3.6%,#4a0710 4.6%,#0f0204 7%),#0b0708}" +
      "#live-switch small{display:block;font:600 12px ui-monospace,Consolas,monospace;letter-spacing:.18em;text-transform:uppercase;color:#c3abb0}" +
      "#live-switch b{display:inline-block;margin:18px 0;font:500 clamp(60px,16vw,120px)/1 Quicksand,'Varela Round',system-ui,sans-serif;letter-spacing:.05em;color:#ffd6dc;padding:.12em .45em;border:3px solid #ffd6dc;border-radius:.3em;text-shadow:0 0 6px #ff2b4a,0 0 16px #ff2b4a,0 0 34px #ff2b4a;box-shadow:0 0 8px #ff2b4a,0 0 24px #ff2b4a,inset 0 0 14px rgba(255,43,74,.7)}" +
      "#live-switch p{margin:0 0 22px;color:#c3abb0}" +
      "#live-switch a{display:inline-block;padding:14px 26px;background:#ff2b4a;color:#fff;text-decoration:none;border-radius:12px;font:800 18px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.04em}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "live-switch"; d.setAttribute("role", "alert");
    d.innerHTML = "<div><small>Pretty Killer is over \u00b7 Finn Shapiro</small><b>LIVE</b><p>" + NAME + " has moved to LIVE. Taking you there in 3 seconds\u2026</p><a href=\"" + GO_TO + "\">Go to LIVE now \u2192</a></div>";
    document.body.appendChild(d);
    document.documentElement.style.overflow = "hidden";
    setTimeout(function(){ location.replace(GO_TO); }, 3000);
  }
  // Finn's private admin link (#admin-...) keeps working after the switch, so LIVE seats can still be managed.
  function isAdmin(){ return location.hash.indexOf("#admin-") === 0; }
  function check(){ if (isAdmin()) return false; if (Date.now() >= SWITCH_AT){ show(); return true; } return false; }
  if (!check()){ var t = setInterval(function(){ if (check()) clearInterval(t); }, 15000); }
})();
