let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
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