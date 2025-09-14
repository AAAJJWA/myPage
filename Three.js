const images = ["emperor_penguin.png", "rockhopper.jpg"];
let imagesIndex = 0;
const sampleImgs = document.getElementsByClassName("sample-imgs");

function showImage(index) {
  for(let i = 0; i < sampleImgs.length; i++) {
    sampleImgs[i].style.visibility = "hidden";
  }
  sampleImgs[index].style.visibility = "visible";
}

setInterval(() => {
  imagesIndex = (imagesIndex + 1) % images.length;
  showImage(imagesIndex);
}, 5000);