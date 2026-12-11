/* Partner logos are managed here. Update only this list. */
window.partnerLogoItems = [
  { name: "adanus", url: "./assets/images/partners/adanus.jpg" },
  { name: "raz", url: "./assets/images/partners/raz.jpg" },
  { name: "global", url: "./assets/images/partners/global.jpg" },
  { name: "wel", url: "./assets/images/partners/wel.jpg" },
  { name: "koko", url: "./assets/images/partners/koko.jpg" },
  { name: "bein", url: "./assets/images/partners/bein.jpg" },
  { name: "anova", url: "./assets/images/partners/anova.jpg" },
  { name: "turan", url: "./assets/images/partners/turan.jpg" },
  { name: "kral", url: "./assets/images/partners/kral.jpg" },
  { name: "ozturk", url: "./assets/images/partners/ozturk.jpg" },
  { name: "majestik", url: "./assets/images/partners/majestik.jpg" },
  { name: "balarisi", url: "./assets/images/partners/balarisi.jpg" },
  { name: "dog", url: "./assets/images/partners/dog.jpg" },
  { name: "fly", url: "./assets/images/partners/fly.jpg" }
];

(function () {
  var wrapper = document.getElementById("partnersSwiperWrapper");
  if (!wrapper || !Array.isArray(window.partnerLogoItems)) {
    return;
  }

  var slides = window.partnerLogoItems
    .filter(function (item) {
      return item && item.url;
    })
    .map(function (item, index) {
      var name = item.name || "Partner " + String(index + 1).padStart(2, "0");
      return (
        '<div class="swiper-slide">' +
          '<div class="partner-card">' +
            '<img src="' + item.url + '" alt="' + name + '" loading="lazy" />' +
          "</div>" +
        "</div>"
      );
    })
    .join("");

  wrapper.innerHTML = slides;
})();
