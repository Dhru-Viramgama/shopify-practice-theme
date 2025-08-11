// Product image switcher
// Changes main image when a thumbnail is clicked

document.addEventListener('DOMContentLoaded', () => {
  const mainImage = document.getElementById('main-product-image-tag');
  const thumbnails = document.querySelectorAll('.product-details-thumbnail');

  if (!mainImage || thumbnails.length === 0) return;

  for (const thumb of thumbnails) {
    thumb.addEventListener('click', () => {
      const newSrc = thumb.getAttribute('data-image-src');
      const newAlt = thumb.getAttribute('data-image-alt');
      if (newSrc) mainImage.src = newSrc;
      if (newAlt) mainImage.alt = newAlt;
    });
  }
});
