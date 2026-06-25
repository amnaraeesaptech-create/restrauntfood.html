
function toggleInfo() {
    let info = document.getElementById("extra-info");

    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}
function toggleInfo() {
    const info = document.getElementById("extra-info");
    info.classList.toggle("hidden");
}
function darkMode() {
    document.body.classList.toggle("dark");
}
