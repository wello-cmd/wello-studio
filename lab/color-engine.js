(function () {
  window.mountLabColors = function ({ primary = "#d4a26a", secondary = "#f3f2ee", swatches = ["#d4a26a", "#2dd4bf", "#ff6b35", "#a78bfa", "#e8c56b", "#f472b6", "#f3f2ee"], onChange }) {
    const aside = document.querySelector(".controls");
    if (!aside) return;
    const row = document.createElement("div");
    row.className = "ctrl-row color-ctrl";
    row.innerHTML = `
      <div class="ctrl-head"><span>Color</span><b id="labColorHex">${primary.toUpperCase()}</b></div>
      <div class="swatch-row">
        ${swatches.map(c => `<button type="button" class="swatch${c.toLowerCase() === primary.toLowerCase() ? " active" : ""}" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join("")}
        <label class="swatch-picker" title="Custom color">
          <input type="color" id="labPrimaryPick" value="${primary}" aria-label="Pick primary color" />
        </label>
        <label class="swatch-picker sec" title="Secondary color">
          <input type="color" id="labSecondaryPick" value="${secondary}" aria-label="Pick secondary color" />
        </label>
      </div>`;
    aside.appendChild(row);

    let p = primary, s = secondary;
    const hexEl = row.querySelector("#labColorHex");
    const pIn = row.querySelector("#labPrimaryPick");
    const sIn = row.querySelector("#labSecondaryPick");
    const btns = [...row.querySelectorAll(".swatch")];

    function emit() {
      hexEl.textContent = p.toUpperCase();
      btns.forEach(b => b.classList.toggle("active", b.dataset.c.toLowerCase() === p.toLowerCase()));
      document.documentElement.style.setProperty("--accent", p);
      if (typeof onChange === "function") onChange(p, s);
    }

    btns.forEach(b => b.addEventListener("click", () => {
      p = b.dataset.c;
      pIn.value = p;
      emit();
    }));
    pIn.addEventListener("input", e => { p = e.target.value; emit(); });
    sIn.addEventListener("input", e => { s = e.target.value; emit(); });
  };

  window.hexToRgb = function (hex) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map(x => x + x).join("") : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  window.hexToVec3 = function (hex) {
    const [r, g, b] = window.hexToRgb(hex);
    return [r / 255, g / 255, b / 255];
  };
})();
