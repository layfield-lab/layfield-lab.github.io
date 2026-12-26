// Research-page reading level: shows the gen / orgo / biochem / pchem version of each description.
// Order of precedence: ?level= in the URL, then the visitor's saved choice, then "gen".
(function () {
  var LEVELS = ["gen", "orgo", "biochem", "pchem"];
  var ALIASES = { adv: "pchem" }; // the first draft had one combined advanced level
  var KEY = "layfield-lab-level";
  var picker = document.getElementById("level-picker");
  if (!picker) return;

  function normalize(level) {
    level = ALIASES[level] || level;
    return LEVELS.indexOf(level) >= 0 ? level : null;
  }
  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(level) {
    try { localStorage.setItem(KEY, level); } catch (e) { /* private mode: choice lasts this page view */ }
  }
  function apply(level) {
    document.documentElement.setAttribute("data-level", level);
    var input = picker.querySelector('input[value="' + level + '"]');
    input.checked = true;
    document.querySelectorAll(".change-course").forEach(function (link) {
      link.textContent = input.parentElement.textContent.trim() + " · Change course";
    });
  }

  document.querySelectorAll(".change-course").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      picker.querySelector(":checked").focus({ preventScroll: true });
      picker.scrollIntoView();
    });
  });

  var fromUrl = normalize(new URLSearchParams(location.search).get("level"));
  apply(fromUrl || normalize(saved()) || "gen");

  picker.addEventListener("change", function (event) {
    var level = event.target.value;
    if (LEVELS.indexOf(level) < 0) return;
    apply(level);
    save(level);
    var url = new URL(location.href);
    url.searchParams.set("level", level);
    history.replaceState(null, "", url);
  });
})();
