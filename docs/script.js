//adds header html to any div with the header id
if (document.getElementById("header")) {
  fetch("/header.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("header").innerHTML = data;
    });
}

//adds footer html to any div with the header id
if (document.getElementById("footer")) {
  fetch("/footer.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("footer").innerHTML = data;
    });
}

//adds project grid html to any div with the header id
if (document.getElementById("projectGrid")) {
  fetch("/projectGrid.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("projectGrid").innerHTML = data;
    });
}

function loadPuzzle(clickedButton, puzzleURL) {
  const sectionDiv = clickedButton.closest(".stars, .fields");
  const wrapper = sectionDiv.querySelector(".puzzle-display");
  const iframe = wrapper.querySelector("iframe");
  wrapper.classList.remove("puzzle-frame-hidden");
  iframe.src = puzzleURL;
  sectionDiv.querySelectorAll(".puzzle-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  clickedButton.classList.add("active");
}

function closePuzzle(closeButton) {
  const display = closeButton.closest("div");
  const iframe = display.querySelector("iframe");
  display.classList.add("puzzle-frame-hidden");
  iframe.src = "";
  const sectionDiv = closeButton.closest(".stars, .fields");
  sectionDiv.querySelectorAll(".puzzle-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
}
