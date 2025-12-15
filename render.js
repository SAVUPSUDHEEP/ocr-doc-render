fetch("image0015.tif.json")
  .then(res => res.json())
  .then(data => renderOCR(data))
  .catch(err => console.error(err));

function renderOCR(ocr) {
  const page = document.getElementById("page");
  const ocrPage = ocr.analyzeResult.pages[0];

  page.style.width  = `${ocrPage.width}px`;
  page.style.height = `${ocrPage.height}px`;

  ocrPage.words.forEach(word => {
    const x = word.polygon[0];
    const y = word.polygon[1];

    const span = document.createElement("span");
    span.className = "ocr-word";
    span.textContent = word.content;

    span.style.left = `${x}px`;
    span.style.top  = `${y}px`;

    page.appendChild(span);
  });

  // SCALE THE WHOLE PAGE (THIS IS THE KEY)
  scalePageToFit();
}
function scalePageToFit() {
  const page = document.getElementById("page");

  const viewportWidth = window.innerWidth - 40;
  const scale = viewportWidth / page.offsetWidth;

  page.style.transformOrigin = "top left";
  page.style.transform = `scale(${scale})`;
}



