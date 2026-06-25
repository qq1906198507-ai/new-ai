/* ── 2D Avatar Controller ── */
(function () {
  "use strict";

  window.avatar3D = {
    setSpeaking: function (val) {
      var box = document.getElementById("avatarBox");
      if (box) {
        if (val) box.classList.add("speaking");
        else box.classList.remove("speaking");
      }
    },
    setExpression: function (expr) {
      var svg = document.querySelector(".avatar-2d svg");
      if (!svg) return;
      if (expr === "surprised") {
        var eyes = svg.querySelectorAll(".eye-left, .eye-right");
        eyes.forEach(function (eye) {
          eye.style.transition = "transform 0.2s";
          eye.style.transform = "scaleY(1.3)";
          setTimeout(function () { eye.style.transform = ""; }, 600);
        });
      }
    }
  };
})();
