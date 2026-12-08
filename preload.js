console.log("Preload running...");

// loop through all the content you want to preload
var images = [];
function preload() {
  for (var i = 0; i < arguments.length; i++) {
    images[i] = new Image();
    images[i].src = preload.arguments[i];
  }
}

// images and sounds
preload(
  "images/background.png",
  "images/background2.png",
  "images/Handunit2.png",
  "images/stage1.png",
  "images/stage2.png",
  "images/Stage3.png",
  "images/Stage4.png",
  "images/exit2.png",
  "images/how.png",
  "images/empty.png",
  "images/You.png",
  "images/cant.png"
);
