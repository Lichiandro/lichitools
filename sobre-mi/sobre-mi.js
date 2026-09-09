const tabs = document.querySelectorAll("#tabs button");
const containers = document.querySelectorAll("#sobre-mi section");

tabs.forEach(tab =>
    tab.addEventListener("click", () => {
        containers.forEach(c => c.classList.remove("meTab"));

        const container = document.getElementById(tab.dataset.link);
        container.classList.add("meTab");

        container.scrollIntoView({
            behavior: "smooth", block: "center"
        });
    })
);


document.getElementById("subir").addEventListener("click", () => {
    document.getElementById("body").scrollIntoView({
        behavior: "smooth"
    });
});

function randomNum(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

document.querySelectorAll(".lichi-gif").forEach(e => {
    e.addEventListener("click", () => {
        let numGif = randomNum(0,5);
        if (!numGif){
            numGif = "";
        }

        e.src = `/lichitools/layout/assets/cat${numGif}.gif`
    })
})