const selector = document.getElementById("themeSelector");

selector.addEventListener("change", () => {
    document.documentElement.dataset.theme = selector.value;
});