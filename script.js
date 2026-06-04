const images = [
    "images/img1.jpeg",
    "images/img2.jpeg",
    "images/img3.jpeg",
    "images/img4.jpeg",
    "images/img5.jpeg",
    "images/img6.jpeg",
	"images/img7.jpeg",
	"images/img8.jpeg"
];

let currentIndex = 0;

function openLightbox(index)
{
    currentIndex = index;

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightbox-img").src =
    images[currentIndex];
}

function closeLightbox()
{
    document.getElementById("lightbox").style.display =
    "none";
}

function changeImage(step)
{
    currentIndex += step;

    if(currentIndex < 0)
    {
        currentIndex = images.length - 1;
    }

    if(currentIndex >= images.length)
    {
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src =
    images[currentIndex];
}