sidebar.classList.toggle("open");

function toggleSidebar() 
{
  const sidebar = document.getElementById("sourceSidebar");
  sidebar.classList.toggle("open");
  main.classList.toggle("no-offset");
}

function loadPuzzle(clickedButton, puzzleURL) 
{
  const sectionDiv = clickedButton.closest(".stars, .fields");
  const wrapper = sectionDiv.querySelector(".puzzle-display");
  const iframe = wrapper.querySelector("iframe");
  wrapper.classList.remove("puzzle-frame-hidden");
  iframe.src = puzzleURL;
  sectionDiv.querySelectorAll(".puzzle-btn").forEach((btn) => {btn.classList.remove("active");});
  clickedButton.classList.add("active");
}

function closePuzzle(closeButton) 
{
  const display = closeButton.closest("div");
  const iframe = display.querySelector("iframe");
  display.classList.add("puzzle-frame-hidden");
  iframe.src = "";
  const sectionDiv = closeButton.closest(".stars, .fields");
  sectionDiv.querySelectorAll(".puzzle-btn").forEach((btn) => {btn.classList.remove("active");});
}

if (document.getElementById('sidebar'))
{
  fetch('https://jackmygoodman.github.io/sidebar.html')
  .then(response => response.text())
  .then(data => {document.getElementById('sidebar').innerHTML = data;});
}
