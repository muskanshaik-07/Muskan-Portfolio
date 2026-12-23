const button = document.createElement("button");

button.innerText = "↑";
button.id = "topBtn";

document.body.appendChild(button);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        button.style.display = "block";
    } else {
        button.style.display = "none";
    }
});

button.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});