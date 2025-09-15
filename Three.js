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

// ----------------------------------------------------

const images2 = ["penguin-fur1.png", "penguin-fur2.png"];
let imagesIndex2 = 0;
const sampleImgs2 = document.getElementsByClassName("sample-imgs2");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function showImage2(index) {
  for(let i = 0; i < sampleImgs.length; i++) {
    sampleImgs2[i].style.visibility = "hidden";
  }
  sampleImgs2[index].style.visibility = "visible";
}

prevBtn.addEventListener("click", () => {
  imagesIndex2 = (imagesIndex2 + images2.length - 1) % images2.length;
  showImage2(imagesIndex2)
})

nextBtn.addEventListener("click", () => {
  imagesIndex2 = (imagesIndex2 + 1) % images2.length;
  showImage2(imagesIndex2)
})

// -------------------------------------------------------

const sections = [
  document.getElementById("section-introduce"), 
  document.getElementById("section-features"),
  document.getElementById("section-faf"),
  document.getElementById("section-classification")
]

function showSection(id) {
  let startSection = -1;

  for(let i = 0; i < sections.length; i++) {
    if (sections[i].id === id) {
      startSection = i;
      break;
    }
  }

    if (startSection !== -1) {
        const targetSection = sections[startSection];

      if (id === "section-introduce" || id === "section-features") {
        if(id === "section-introduce") {
        for (let i = 0; i < sections.length; i++) {
          sections[i].style.display = "block";
        }

        if(id === "section-features") {
        for (let i = 0; i < sections.length; i++) {
          if (i < startSection) {
            sections[i].style.display = "none";
          } else {
            sections[i].style.display = "block";
          }
        }

        window.scrollTo({
          top: targetSection.offsetTop - 100, // header 높이 보정
          behavior: "smooth"
        });
        return; // 여기서 종료
      }
    }
  }

    if(targetSection.style.display === "none" || targetSection.style.display === "") {
      for(let i = 0; i < sections.length; i++) {
        if(i < startSection) {
          sections[i].style.display = "none";
        } else {
          sections[i].style.display = "block"
        }
      }

      expandBtn.style.display = "none";
    } else {
      setTimeout(() => {
        window.scrollTo({
          top: targetSection.offsetTop - 100,
          behavior: "smooth"
        });
      }, 100);
    }
  }
}

// ------------------------------------------------------------------

const menuLinks = document.querySelectorAll("#introduce-penguin-box a");

for (let i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function(e) {
    e.preventDefault();
    
    const targetSection = this.dataset.section; 
    // <a data-section="..."> 값 읽기
    
    showSection(targetSection); 
  });
}

// -----------------------------------------------------------------

// 확장 버튼 기능
const hiddenSections = [
  document.getElementById("section-faf"),
  document.getElementById("section-classification")
];

let expandSection = 0;
const expandBtn = document.getElementById("expand-btn");

expandBtn.addEventListener("click", () => {
  if (expandSection < hiddenSections.length) {
    hiddenSections[expandSection].style.display = "block";

    setTimeout(() => {
      hiddenSections[expandSection].scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 0);

    expandSection++;

    if (expandSection === hiddenSections.length) {
      expandBtn.style.display = "none";
    }
  }
});

// -----------------------------------------------------------

const penguin_cant_fly = document.getElementById("penguin-specifies-box");

penguin_cant_fly.addEventListener("click", function(e) {
  e.preventDefault();
  showSection("section-faf");
});