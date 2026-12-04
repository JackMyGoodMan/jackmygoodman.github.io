function toggleSidebar() {
  const sidebar = document.getElementById("sourceSidebar");
  sidebar.classList.toggle("open");
}

function loadPuzzle(clickedButton, puzzleURL) {
  const iframe = document.getElementById("puzzle-frame");
  if (puzzleURL == "")
  {
    iframe.setAttribute("class", "puzzle-frame-hidden")
  }
  else{
    iframe.setAttribute("class", "puzzle-frame")
    iframe.src = puzzleURL;

    // update button styles
    const buttons = document.querySelectorAll(".puzzle-btn");
    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });
    clickedButton.classList.add("active");
  }
}

if (document.getElementById('sidebar'))
{
  fetch('https://jackmygoodman.github.io/sidebar.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('sidebar').innerHTML = data;
  });
}

// // Create a 10x10 grid of clickable elements
// var lastClicked;
// var grid = clickableGrid(10,10,function(el,row,col,i){
//     console.log("You clicked on element:",el);
//     console.log("You clicked on row:",row);
//     console.log("You clicked on col:",col);
//     console.log("You clicked on item #:",i);

//     //el.className='clicked';
//     //if (lastClicked) lastClicked.className='';
//     if (el.className == '') el.className = 'cross';
//     else if (el.className == 'cross') el.className = 'star';
//     else el.className = '';

// });

// document.body.appendChild(grid);
     
// function clickableGrid( rows, cols, callback ){
//     var i=0;
//     var grid = document.createElement('table');
//     grid.className = 'grid';
//     for (var r=0;r<rows;++r){
//         var tr = grid.appendChild(document.createElement('tr'));
//         for (var c=0;c<cols;++c){
//             var cell = tr.appendChild(document.createElement('td'));
//             cell.innerHTML = "";
//             cell.addEventListener('click',(function(el,r,c,i){
//                 return function(){
//                     callback(el,r,c,i);
//                 }
//             })(cell,r,c,i),false);
//         }
//     }
//     return grid;
// }