(function () {
  const hideSplash = () => {
    const splash = document.getElementById("dilif-splash");
    if (!splash || splash.classList.contains("is-hidden")) return;
    splash.classList.add("is-hidden");
    setTimeout(() => splash.remove(), 650);
  };

  window.addEventListener("load", () => {
    setTimeout(hideSplash, 1750);
  });

  // Ապահովության համար՝ առավելագույնը 3.5 վրկ հետո անպայման բացվի
  setTimeout(hideSplash, 3500);
})();
