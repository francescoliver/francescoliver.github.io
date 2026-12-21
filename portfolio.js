const filters = document.querySelector("[data-filters]");
if (filters) {
    filters.hidden = false;
    const buttons = filters.querySelectorAll("button");
    const cards = document.querySelectorAll(".case-grid [data-category]");
    filters.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;
        const chosen = button.dataset.filter;
        buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        cards.forEach((card) => {
            card.hidden = chosen !== "all" && !card.dataset.category.split(" ").includes(chosen);
        });
    });
}

const language = document.documentElement.lang;
const metricFormat = new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

document.querySelectorAll("[data-market]").forEach((chart) => {
    const selector = chart.querySelector("[data-market-select]");
    const note = chart.querySelector("[data-market-note]");
    const rows = chart.querySelectorAll("tbody tr");

    function showMarket() {
        const market = window.datosMercados[selector.value];
        rows.forEach((row, index) => {
            row.querySelectorAll("td").forEach((cell, series) => {
                const value = market.errors[index][series];
                cell.querySelector("span").textContent = metricFormat.format(value);
                cell.querySelector("i").style.setProperty("--v", (value / 9 * 100).toFixed(3) + "%");
            });
        });
        note.textContent = language === "es"
            ? market.stocks + " acciones · " + market.dates + " fechas de prueba por acción y horizonte"
            : market.stocks + " stocks · " + market.dates + " test dates per stock and horizon";
    }

    if (window.datosMercados) {
        selector.disabled = false;
        selector.addEventListener("change", showMarket);
        showMarket();
    }
});
