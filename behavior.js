const buttons = document.querySelectorAll('.expand-button');
const paragraphs = document.querySelectorAll(".question-desc");
paragraphs.forEach(paragraph => {

  paragraph.style.display = "none";
});


buttons.forEach(button => {
  button.addEventListener("click", () => {

    let paragraph = button.closest(".question").querySelector(".question-desc");
    let img = button.closest(".question-title").querySelector("img");

    if (paragraph.style.display === "none") {
      paragraph.style.display = "block";
    } else {
      paragraph.style.display = "none";
    }

    if(img.src.includes("icon-plus.svg")) {
      img.src = "assets/images/icon-minus.svg";
    }
    else {
      img.src = "assets/images/icon-plus.svg";
    }
  });
});