const imgs = document.querySelector(".image-container"); // Select image container
const img = document.querySelectorAll(".image-container img");

let idx = 0;

function run() {
    idx++;

    if (idx > img.length - 1) {
        idx = 0;
    }

    imgs.style.transform = `translateX(${-idx * 400}px)`; // Move the images left
}

setInterval(run, 2000);
