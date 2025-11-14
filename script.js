const $ = (s) => document.querySelector(s);
let selectedTextBox = null;


const thumbsSwiper = new Swiper('.thumbs-swiper', {
  direction: "vertical",
  slidesPerView: "auto",
  freeMode: true,
});

const mainSwiper = new Swiper('.main-swiper', {
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  pagination: { el: '.swiper-pagination' },
});


document.querySelectorAll(".thumb").forEach((t, i) => {
  t.addEventListener("click", () => mainSwiper.slideTo(i));
});


function createTextBox(content = "Edit me") {
  const canvas = document.querySelector(`.canvas[data-slide-index="${mainSwiper.activeIndex}"]`);
  const box = document.createElement("div");

  box.className = "text-box";
  box.innerText = content;
  box.style.left = "30px";
  box.style.top = "30px";

  const resize = document.createElement("div");
  resize.className = "resize-handle";
  box.appendChild(resize);


  box.addEventListener("pointerdown", (e) => {
    if (e.target === resize) return;
    selectBox(box);
    startDrag(e, box);
  });

  
  resize.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    selectBox(box);
    startResize(e, box);
  });


  box.addEventListener("dblclick", () => {
    box.contentEditable = true;
  });

  canvas.appendChild(box);
  selectBox(box);
}

$("#addTextBtn").addEventListener("click", () => createTextBox("Your text here"));


function selectBox(box) {
  document.querySelectorAll(".text-box").forEach(b => b.classList.remove("selected"));
  selectedTextBox = box;

  if (!box) {
    $("#selectedInfo").innerText = "None";
    return;
  }

  box.classList.add("selected");
  $("#leftText").value = box.innerText;
  $("#selectedInfo").innerText = box.innerText;
}


$("#leftText").addEventListener("input", () => {
  if (selectedTextBox) selectedTextBox.innerText = $("#leftText").value;
});


function startDrag(e, box) {
  e.preventDefault();
  e.stopPropagation();

  const canvas = box.closest(".canvas");
  const canvasRect = canvas.getBoundingClientRect();

  const boxRect = box.getBoundingClientRect();
  const offsetX = e.clientX - boxRect.left;
  const offsetY = e.clientY - boxRect.top;

  function move(ev) {
    let newLeft = ev.clientX - canvasRect.left - offsetX;
    let newTop = ev.clientY - canvasRect.top - offsetY;

   
    newLeft = Math.max(0, Math.min(newLeft, canvasRect.width - box.offsetWidth));
    newTop = Math.max(0, Math.min(newTop, canvasRect.height - box.offsetHeight));

    box.style.left = newLeft + "px";
    box.style.top = newTop + "px";
  }

  function stop() {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", stop);
  }

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
}


function startResize(e, box) {
  const startW = box.offsetWidth;
  const startH = box.offsetHeight;
  const startX = e.clientX;
  const startY = e.clientY;

  function move(ev) {
    box.style.width = startW + (ev.clientX - startX) + "px";
    box.style.height = startH + (ev.clientY - startY) + "px";
  }

  function stop() {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", stop);
  }

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
}


$("#deleteTextBtn").addEventListener("click", () => {
  if (selectedTextBox) {
    selectedTextBox.remove();
    selectedTextBox = null;
  }
});


$("#fontFamily").addEventListener("change", () => {
  if (selectedTextBox)
    selectedTextBox.style.fontFamily = $("#fontFamily").value;
});

$("#fontSize").addEventListener("input", () => {
  if (selectedTextBox)
    selectedTextBox.style.fontSize = $("#fontSize").value + "px";
});

$("#fontColor").addEventListener("input", () => {
  if (selectedTextBox)
    selectedTextBox.style.color = $("#fontColor").value;
});

$("#boldBtn").addEventListener("click", () => {
  if (selectedTextBox)
    selectedTextBox.style.fontWeight =
      selectedTextBox.style.fontWeight === "bold" ? "normal" : "bold";
});

$("#italicBtn").addEventListener("click", () => {
  if (selectedTextBox)
    selectedTextBox.style.fontStyle =
      selectedTextBox.style.fontStyle === "italic" ? "normal" : "italic";
});

$("#alignLeft").addEventListener("click", () => {
  if (selectedTextBox) selectedTextBox.style.textAlign = "left";
});

$("#alignCenter").addEventListener("click", () => {
  if (selectedTextBox) selectedTextBox.style.textAlign = "center";
});

$("#alignRight").addEventListener("click", () => {
  if (selectedTextBox) selectedTextBox.style.textAlign = "right";
});
