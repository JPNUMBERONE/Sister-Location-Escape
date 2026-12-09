var shocksLeft = 3;
var timerStarted = false;

var tutorialShown = false;

var ambience = new Audio("audio/ambience.mp3");
ambience.loop = true;
ambience.volume = 0;

var wrongsound = new Audio("audio/wrong_answer.mp3");

function showModal0() {
  document.getElementById("modal1").style.display = "flex";
  document.getElementById("body0").style.display = "flex";
  document.getElementById("back").style.display = "flex";

  if (!tutorialShown) {
    document.getElementById("body0").style.display = "flex";
    tutorialShown = true;
  } else {
    document.getElementById("body0").style.display = "none";
  }
}

function showModal() {
  document.getElementById("modal1").style.display = "flex";
  document.getElementById("back").style.display = "flex";
}

function hideModal() {
  document.getElementById("body0").style.display = "none";
  document.getElementById("modal1").style.display = "none";
  document.getElementById("back").style.display = "none";
  document.getElementById("body1").style.display = "block";
  document.getElementById("body2").style.display = "none";
  document.getElementById("body3").style.display = "none";
  document.getElementById("body4").style.display = "none";
  document.getElementById("body5").style.display = "none";
  document.getElementById("body6").style.display = "none";
}
function previous0() {
  document.getElementById("body0").style.display = "none";
  document.getElementById("body1").style.display = "block";
  document.getElementById("body2").style.display = "none";
  document.getElementById("body3").style.display = "none";
  document.getElementById("body4").style.display = "none";
  document.getElementById("body5").style.display = "none";
  document.getElementById("body6").style.display = "none";
  startFoxyTimer();
  fadeInAmbience();
}

function fadeInAmbience() {
  ambience.play();

  var volume = 0;

  var fade = setInterval(function () {
    if (volume < 0.1) {
      volume += 0.01;
      ambience.volume = volume;
    } else {
      clearInterval(fade);
    }
  }, 100);
}
function increaseAmbience() {
  var fade = setInterval(function () {
    if (ambience.volume < 0.5) {
      ambience.volume += 0.01;
    } else {
      ambience.volume = 0.5;
      clearInterval(fade);
    }
  }, 100);
}
function decreaseAmbience() {
  var fade = setInterval(function () {
    if (ambience.volume > 0.1) {
      ambience.volume -= 0.01;
    } else {
      ambience.volume = 0.1;
      clearInterval(fade);
    }
  }, 100);
}

function previous() {
  document.getElementById("body1").style.display = "block";
  document.getElementById("body2").style.display = "none";
  document.getElementById("body3").style.display = "none";
  document.getElementById("body4").style.display = "none";
  document.getElementById("body5").style.display = "none";
  document.getElementById("body6").style.display = "none";
}
function task1() {
  document.getElementById("body1").style.display = "none";
  document.getElementById("body2").style.display = "block";
}
function next() {
  document.getElementById("body2").style.display = "none";
  document.getElementById("body3").style.display = "block";
}
function next2() {
  document.getElementById("body3").style.display = "none";
  document.getElementById("body4").style.display = "block";
  if (!timerStarted) {
    startGameTimer();
    timerStarted = true;
  }
}
function next3() {
  document.getElementById("body4").style.display = "none";
  document.getElementById("body5").style.display = "flex";
  document.body.style.backgroundImage = 'url("images/exit2.png")';
  document.getElementById("hand-unit").style.display = "none";
  document.getElementById("out").style.display = "block";
  setTimeout(function () {
    document.getElementById("modal1").style.display = "none";
    document.getElementById("back").style.display = "none";
  }, 1500);
}
function previous2() {
  document.getElementById("body1").style.display = "none";
  document.getElementById("body2").style.display = "block";
  document.getElementById("body3").style.display = "none";
}
function previous3() {
  document.getElementById("body3").style.display = "block";
  document.getElementById("body4").style.display = "none";
}
function foxy() {
  document.getElementById("body6").style.display = "block";
  document.getElementById("body1").style.display = "none";
}
var foxyTimer;

function startFoxyTimer() {
  clearTimeout(foxyTimer);

  foxyTimer = setTimeout(function () {
    foxyStage = 2;
    document.getElementById("foxy").src = "images/stage2.png";

    foxyTimer = setTimeout(function () {
      foxyStage = 3;
      document.getElementById("foxy").src = "images/Stage3.png";
      increaseAmbience();

      foxyTimer = setTimeout(function () {
        foxyStage = 4;
        document.getElementById("foxy").src = "images/Stage4.png";

        foxyTimer = setTimeout(function () {
          if (foxyStage != 4) return;

          var video = document.getElementById("gameOver");

          video.style.display = "block";
          video.currentTime = 0;
          video.play();
          ambience.pause();

          setTimeout(function () {
            document.getElementById("gameOver").style.display = "none";
            document.getElementById("gameOver2").style.display = "block";
          }, 5000);
        }, 5000);
      }, 15000);
    }, 15000);
  }, 15000);
}
var shock = new Audio("audio/shock.mp3");

function reset() {
  if (shocksLeft > 0 && foxyStage < 4) {
    clearTimeout(foxyTimer);

    shock.currentTime = 0;
    shock.volume = 0.3;
    shock.play();

    shocksLeft--;

    foxyStage = 1;
    document.getElementById("foxy").src = "images/stage1.png";
    decreaseAmbience();

    if (shocksLeft == 2) {
      document.getElementById("shock").src = "images/2-shocks.png";
    } else if (shocksLeft == 1) {
      document.getElementById("shock").src = "images/1-shock.png";
    } else if (shocksLeft == 0) {
      document.getElementById("shock").src = "images/0-shocks.png";
    }

    startFoxyTimer();
  }
}

// Arrow elements
var arrow = document.getElementById("movingArrow");
var arrow2 = document.getElementById("movingArrow2");
var arrow3 = document.getElementById("movingArrow3");

// Arrow positions and movement
var position = 0;
var position2 = 0;
var position3 = 0;

var direction = 1;
var direction2 = 1;
var direction3 = 1;

var speed = 1.2;
var speed2 = 1.2;
var speed3 = 1.2;

// Arrow statuses
var arrow1Stopped = false;
var arrow2Stopped = false;
var arrow3Stopped = false;

var roundOver = false;

// Target percentages
var target1 = 49.6;
var target2 = 22;
var target3 = 64;

var winningRange1 = 10;
var winningRange2 = 8;
var winningRange3 = 6;

// Intervals
var arrowInterval;
var arrowInterval2;
var arrowInterval3;

// Start all arrows
function startArrows() {
  clearInterval(arrowInterval);
  clearInterval(arrowInterval2);
  clearInterval(arrowInterval3);

  // Keep the rest of your existing code here
  arrowInterval = setInterval(function () {
    position += speed * direction;

    if (position >= 92) direction = -1;
    if (position <= 0) direction = 1;

    arrow.style.left = position + "%";
  }, 10);

  arrowInterval2 = setInterval(function () {
    position2 += speed2 * direction2;

    if (position2 >= 92) direction2 = -1;
    if (position2 <= 0) direction2 = 1;

    arrow2.style.left = position2 + "%";
  }, 10);

  arrowInterval3 = setInterval(function () {
    position3 += speed3 * direction3;

    if (position3 >= 92) direction3 = -1;
    if (position3 <= 0) direction3 = 1;

    arrow3.style.left = position3 + "%";
  }, 10);
}

// Check for a win
function checkWin() {
  if (arrow1Stopped && arrow2Stopped && arrow3Stopped) {
    roundOver = true;
    document.getElementById("next1").style.display = "block";
  }
}

// If an arrow misses
function failRound() {
  if (roundOver) return;

  roundOver = true;

  clearInterval(arrowInterval);
  clearInterval(arrowInterval2);
  clearInterval(arrowInterval3);

  document.getElementById("redoBtn").style.display = "block";
}

// First stop button
document.getElementById("stopBtn1").addEventListener("click", function () {
  if (roundOver || arrow1Stopped) return;

  clearInterval(arrowInterval);

  if (Math.abs(position - target1) <= winningRange1) {
    arrow1Stopped = true;
  } else {
    failRound();
  }

  checkWin();
});

// Second stop button
document.getElementById("stopBtn2").addEventListener("click", function () {
  if (roundOver || arrow2Stopped) return;

  clearInterval(arrowInterval2);

  if (Math.abs(position2 - target2) <= winningRange2) {
    arrow2Stopped = true;
  } else {
    failRound();
  }

  checkWin();
});

// Third stop button
document.getElementById("stopBtn3").addEventListener("click", function () {
  if (roundOver || arrow3Stopped) return;

  clearInterval(arrowInterval3);

  if (Math.abs(position3 - target3) <= winningRange3) {
    arrow3Stopped = true;
  } else {
    failRound();
  }

  checkWin();
});

// Redo function
function redo() {
  position = 0;
  position2 = 0;
  position3 = 0;

  direction = 1;
  direction2 = 1;
  direction3 = 1;

  arrow.style.left = "0%";
  arrow2.style.left = "0%";
  arrow3.style.left = "0%";

  arrow1Stopped = false;
  arrow2Stopped = false;
  arrow3Stopped = false;

  roundOver = false;

  document.getElementById("redoBtn").style.display = "none";
  document.getElementById("next1").style.display = "none";

  startArrows();
}

document.getElementById("redoBtn").addEventListener("click", redo);

// Start the game
startArrows();

console.log("JavaScript operational"); // run on startup to make sure JS is working

var input_div1 = document.getElementById("answer1");

function checkInput1() {
  console.log(input_div1.value);
  if (input_div1.value == "Leave") {
    document.getElementById("answer1").style.color = "green";
    document.getElementById("answer1").disabled = true;
  } else if (input_div1.value == "leave") {
    document.getElementById("answer1").style.color = "green";
    document.getElementById("answer1").disabled = true;
  } else {
    wrongsound.play();
  }
  checkSolution();
}

function checkSolution() {
  if (document.getElementById("answer1").style.color == "green") {
    document.getElementById("next3").style.display = "block";
  }
}

x = 0;

function correctClick() {
  console.log("RIGHT"); // 'e' in JS == 'this' in HTML
  x++;

  if (x == 1) {
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 2) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 3) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 4) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 5) {
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 6) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 7) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 8) {
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 9) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 10) {
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 11) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 12) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 13) {
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 14) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 15) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 16) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 17) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 18) {
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 19) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 20) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 21) {
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 22) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 23) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 24) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 25) {
    document.getElementById("green").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 26) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 27) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("yellow").onclick = correctClick;
    document.getElementById("simon").textContent = "YELLOW!";
    document.getElementById("simon").style.color = "yellow";
  } else if (x == 28) {
    document.getElementById("yellow").onclick = incorrectClick;
    document.getElementById("blue").onclick = correctClick;
    document.getElementById("simon").textContent = "BLUE!";
    document.getElementById("simon").style.color = "blue";
  } else if (x == 29) {
    document.getElementById("blue").onclick = incorrectClick;
    document.getElementById("red").onclick = correctClick;
    document.getElementById("simon").textContent = "RED!";
    document.getElementById("simon").style.color = "red";
  } else if (x == 30) {
    document.getElementById("red").onclick = incorrectClick;
    document.getElementById("green").onclick = correctClick;
    document.getElementById("simon").textContent = "GREEN!";
    document.getElementById("simon").style.color = "green";
  } else if (x == 31) {
    document.getElementById("simon").textContent = "COMPLETE!";
    document.getElementById("next4").style.display = "block";
    clearTimeout(gameTimer);
    timerStarted = false;
  }
}
function incorrectClick() {
  clearTimeout(gameTimer);
  console.log("WRONG");
  x = 0;

  // Reset the sequence
  document.getElementById("simon").textContent = "START AGAIN!";
  document.getElementById("simon").style.color = "green";

  // Reset the button functions
  document.getElementById("blue").onclick = incorrectClick;
  document.getElementById("red").onclick = incorrectClick;
  document.getElementById("yellow").onclick = incorrectClick;
  document.getElementById("green").onclick = incorrectClick;

  // Hide the next button
  document.getElementById("next4").style.display = "none";
  document.getElementById("redo2").style.display = "block";
  timerStarted = false;
}

function redo3() {
  x = 0;

  document.getElementById("redo2").style.display = "none";
  document.getElementById("next4").style.display = "none";

  document.getElementById("simon").textContent = "GREEN!";
  document.getElementById("simon").style.color = "green";

  document.getElementById("blue").onclick = incorrectClick;
  document.getElementById("red").onclick = incorrectClick;
  document.getElementById("yellow").onclick = incorrectClick;
  document.getElementById("green").onclick = correctClick;
  if (!timerStarted) {
    startGameTimer();
    timerStarted = true;
  }
}
function nextRoom() {
  window.location.href = "https://liyahedwards-creator.github.io/Room-4/";
}
var gameTimer;
var timeLeft = 45;

function startGameTimer() {
  clearInterval(gameTimer);

  timeLeft = 45;
  document.getElementById("rowTimer").textContent = timeLeft;

  gameTimer = setInterval(function () {
    timeLeft--;

    document.getElementById("rowTimer").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameTimer);
      incorrectClick();
      document.getElementById("simon").textContent = "TIME'S UP!";
    }
  }, 1000);
}
