(function () {
  var el = document.getElementById("stahl-trend-widget");

  if (!el) {
    console.log("stahl-trend-widget not found");
    return;
  }

  el.innerHTML = `
    <div style="
      padding:24px;
      border-radius:18px;
      background:#111;
      color:white;
      font-family:Arial,sans-serif;
    ">
      <h2 style="margin:0 0 8px;">Stahl Trend Widget Works</h2>
      <p style="margin:0;">Squarespace embed is alive.</p>
    </div>
  `;
})();