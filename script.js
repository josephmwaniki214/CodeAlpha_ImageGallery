const gallery = document.getElementById("gallery");
const images = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
];
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightbox-img");
const closeBtnEl = document.getElementById("close");

images.forEach((image) => {
  const imgEl = document.createElement("img");
  imgEl.src = image;
  gallery.appendChild(imgEl);
});

const galleryImages = document.querySelectorAll(".gallery img");
galleryImages.forEach((image) => {
  image.addEventListener("click", () => {
    lightboxImgEl.src = image.src;
    lightboxEl.style.display = "flex";
  });
});
closeBtnEl.addEventListener("click", () => {
  lightboxEl.style.display = "none";
});
