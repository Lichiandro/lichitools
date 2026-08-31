document.getElementById("btn-a").addEventListener("click", () => {
    document.getElementById("tab-a").scrollIntoView({
        behavior: "smooth", block: "center"
    });
});

document.getElementById("btn-b").addEventListener("click", () => {
    document.getElementById("tab-b").scrollIntoView({
        behavior: "smooth", block: "center"
    });
});

document.getElementById("btn-c").addEventListener("click", () => {
    document.getElementById("tab-c").scrollIntoView({
        behavior: "smooth", block: "center"
    });
});

document.getElementById("btn-d").addEventListener("click", () => {
    document.getElementById("tab-d").scrollIntoView({
        behavior: "smooth", block: "center"
    });
});

document.getElementById("btn-e").addEventListener("click", () => {
    document.getElementById("tab-e").scrollIntoView({
        behavior: "smooth", block: "center"
    });
});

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