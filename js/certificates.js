// ================================ Сертификаты: подвкладки-фильтры по направлениям
// Кнопка .research-tab[data-cat="x"] показывает только карточки .certificate-item[data-cat="x"]; "all" — все.
(function () {
    const section = document.getElementById("certificate");
    if (!section) return;
    const buttons = section.querySelectorAll(".cert-tabs .research-tab");
    const items = section.querySelectorAll(".certificate-item[data-cat]");

    buttons.forEach((btn) => {
        const cat = btn.dataset.cat;
        const n = cat === "all" ? items.length : section.querySelectorAll(`.certificate-item[data-cat="${cat}"]`).length;
        btn.querySelector(".research-count").textContent = n;
        if (!n) btn.hidden = true;

        btn.addEventListener("click", () => {
            buttons.forEach((other) => {
                other.classList.toggle("active", other === btn);
                other.setAttribute("aria-selected", String(other === btn));
            });
            items.forEach((item) => item.classList.toggle("hidden", cat !== "all" && item.dataset.cat !== cat));
        });
    });
})();
