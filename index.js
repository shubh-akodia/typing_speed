var demopara = document.querySelector(".demo_text");
var copypara = document.querySelector(".copy_text");
var levelselect = document.getElementById("level");
var choose = document.getElementById("choose");
var confirmbtn = document.getElementById("confirmbtn");
var wordcountbox = document.getElementById("wordcount");
var wordlimit = document.getElementById("wordlimit");
var checkbtn = document.getElementById("check_btn");
var timer = document.getElementById("timer");
var pauseBtn = document.getElementById("pause_btn");
var typingBox = document.querySelector(".copy_text");
var speed = document.getElementById("speed");
var correctWordsField = document.getElementById("correct");
var incorrectWordsField = document.getElementById("Incorrect");
var accuracyWordsField = document.getElementById("accuracy_letters");
var correctLettersField = document.getElementById("correct_letters");
var incorrectLettersField = document.getElementById("incorrect_letters");
var accuracyLettersField = document.getElementById("accuracy_letters");
var levelselect = document.getElementById("level");
var demopara = document.querySelector(".demo_text");
var copypara = document.querySelector(".copy_text");
var checkbtn = document.getElementById("check_btn");

// LEVEL changes 
levelselect.addEventListener("change", function () {

    
    demopara.value = "";
    copypara.innerText = "";

    document.getElementById("check").style.display = "none";
    document.getElementById("wordcount").style.display = "none";
    document.getElementById("wordlimit").value = "";

    // Disable submit button 
    checkbtn.disabled = true;

    // Reset Timer
    sec = 0;
    showTime();
    clearInterval(interval);
    interval = null;
    paused = false;
    document.getElementById("pause_btn").textContent = "Pause";

    // Reset result fields
    document.getElementById("correct_letters").value = "";
    document.getElementById("incorrect_letters").value = "";
    document.getElementById("correct").value = "";
    document.getElementById("Incorrect").value = "";
    document.getElementById("accuracy_letters").value = "";
    document.getElementById("speed").value = "";
});

// button disabled first
checkbtn.disabled = true;

// button enable
copypara.addEventListener("input", function () {
    if (copypara.innerText.trim().length > 0) {
        checkbtn.disabled = false;  
        checkbtn.style.opacity = "1";
        checkbtn.style.cursor = "pointer";
    } else {
        checkbtn.disabled = true;    
        checkbtn.style.opacity = "0.5";
        checkbtn.style.cursor = "not-allowed";
    }
});

// paragraph of each level
var paragraph = {
    
    Easy: ["Every morning, I wake up early and brush my teeth. I take a bath and eat my breakfast with my family. Then I get ready to go to school. I love to study new things and play with my friends during break time.",
        "There are four main seasons: summer, winter, rainy, and spring. I like spring the most because flowers bloom everywhere. In summer, the days are hot and long. During the rainy season, it rains a lot and the air becomes cool.",
        "I have a pet dog. His name is Bruno. He is very playful and friendly. He likes to run in the garden and play with a ball. Every morning, I take him for a walk."],

    Intermediate: ["Time management is a very important skill in life. It helps us to finish our work on time and stay organized. People who manage their time well are usually more successful and less stressed. To manage time properly, we should make a timetable and follow it. We must give time to both work and rest. If we waste time on unimportant things, we may miss good opportunities. Remember, once time is lost, it never comes back, so we should use every minute wisely.",
        "Nature gives us everything we need to live — fresh air, water, food, and shelter. Trees provide oxygen and keep the environment clean. Rivers, mountains, and forests make our planet beautiful. But humans are destroying nature by cutting trees and polluting the air and water. We must protect nature by planting trees, saving water, and avoiding plastic. If we take care of nature, it will take care of us. Living close to nature brings peace and happiness.",
        "Friendship is one of the most precious relationships in life. A true friend understands you, supports you, and never leaves you in difficult times. Friends make our lives more joyful and meaningful. Good friends help us grow and become better people. However, it is important to choose friends who have positive habits and values. A single true friend is better than a hundred fake ones."],

    Advance: ["In the modern era, technology has become an inseparable part of human existence. From communication to education and healthcare, every aspect of life is influenced by digital innovations. Artificial intelligence, automation, and data science have revolutionized industries and created countless opportunities. However, this rapid technological advancement also brings challenges such as privacy concerns, unemployment due to automation, and the overdependence on machines. To create a balanced future, society must ensure that technology serves humanity rather than replaces it.",
        "Environmental sustainability has become one of the most pressing issues of the twenty-first century. The increasing rate of pollution, deforestation, and global warming threatens the balance of our planet’s ecosystem. Sustainable development aims to meet human needs without compromising the ability of future generations to meet theirs. Governments, businesses, and individuals must work together to adopt renewable energy sources, reduce waste, and promote eco-friendly lifestyles. Protecting the environment is not just a responsibility; it is a necessity for our survival.",
        "Artificial Intelligence is transforming the world at an unprecedented pace. Machines are now capable of learning, reasoning, and even making independent decisions. From self-driving cars to virtual assistants, AI is redefining the boundaries of human capability. However, as this technology grows more powerful, ethical concerns arise — such as bias in algorithms, data privacy, and job displacement. To ensure a safe and fair future, it is essential to create transparent AI systems and establish global standards for their responsible use."]
};

choose.onclick=function () {
    var level = levelselect.value;
    demopara.value = "";
    // copypara.value = "";
    copypara.innerText="";
    correctWordsField.value = "";
    incorrectWordsField.value = "";
    accuracyWordsField.value = "";
    correctLettersField.value = "";
    incorrectLettersField.value = "";
    accuracyLettersField.value = "";

    if (level === "Set Custom") {
        wordcountbox.style.display = "block";
    }
    else {
        wordcountbox.style.display = "none";
        if (paragraph[level]) {
            demopara.value = paragraph[level][Math.floor(Math.random() * paragraph[level].length)];

        }
        else {
            alert("Please select a valid level!");
        }
    }

};
// // hide custom wordlimit by default
// wordcountbox.style.display = "none";

// levelselect.onchange = function () {
//     if (levelselect.value === "Set Custom") {
//         wordcountbox.style.display = "block";
//     }
//     else {
//         wordcountbox.style.display = "none";
//     }
// };

// select set custom


// for set custom get cdn 
confirmbtn.onclick=function(){
     var wordcount = parseInt(wordlimit.value);
     if(!wordcount || wordcount<=0)
     {
        alert("Please enter a valid word count!");
        return;
     }
     demopara.value ="Loading Paragraph.....";

    var script = document.createElement("script");
    script.src = "https://baconipsum.com/api/?type=meat-and-filler&paras=5&callback=showText";
    document.body.appendChild(script);
  
  // Callback function chalega jab data milega
  window.showText = function (data) {
    var fullText = data.join(" ");
    var words = fullText.split(" ");
    var limited = words.slice(0, wordcount).join(" ");
    demopara.value = limited + ".";
  };
};
    
// Timer function
let sec = 0;
let interval;
let paused = false;

// time show function
function showTime() {
  let min = Math.floor(sec / 60);
  let s = sec % 60;
  timer.textContent = 
    (min < 10 ? "0" + min : min) + ":" + (s < 10 ? "0" + s : s);
}

// typing starts
typingBox.oninput = function () {
  if (paused) {
    typingBox.value = typingBox.value.slice(0, -1);
    return;
}

 if (!interval) {
    interval = setInterval(() => {
      if (!paused) {
        sec++;
        showTime();
      }
    }, 1000);
  }
};

// // pause / resume button
// pauseBtn.onclick = function () {
//   paused = !paused;

//   if (paused) {
//     pauseBtn.textContent = "Resume";
//     typingBox.readOnly = true; // disable typing
//     typingBox.style.backgroundColor = "#f0f0f0"; // optional visual effect
//   } else {
//     pauseBtn.textContent = "Pause";
//     typingBox.readOnly = false; // enable typing
//     typingBox.style.backgroundColor = "white";
//     typingBox.focus();
//   }
// };

// // start timer on first key press
// typingBox.oninput = function () {
//   if (!interval) {
//     interval = setInterval(() => {
//       if (!paused) {
//         sec++;
//         showTime();
//       }
//     }, 1000);
//   }
// };


// pause / resume button
pauseBtn.onclick = function () {
  paused = !paused;

  if (paused) {
    pauseBtn.textContent = "Resume";
    typingBox.readOnly = true; 
    typingBox.style.pointerEvents = "none";
  } else {
    pauseBtn.textContent = "Pause";
    typingBox.readOnly = false; 
    typingBox.style.backgroundColor = "white";
    typingBox.style.pointerEvents = "auto"; 
    
  }
};


// stop timer when submit
checkbtn.onclick = function () {

   document.getElementById("check").style.display = "block";
   document.getElementById("timer_div").style.display="none";

    clearInterval(interval);
    interval = null;
    paused = false;
    pauseBtn.textContent = "Pause";

    var originalText = demopara.value.trim();
    var typedText = copypara.innerText.trim();


    //  Words calculation
   
    var originalWords = originalText.split(/\s+/);
    var typedWords = typedText.split(/\s+/);

    var correctWords = 0;
    var incorrectWords = 0;

    for (var i = 0; i < typedWords.length; i++) {
        if (typedWords[i] === originalWords[i]) correctWords++;
        else incorrectWords++;
    }

    var totalWords = correctWords + incorrectWords;
    var accuracyWords = totalWords > 0 ? ((correctWords / totalWords) * 100).toFixed(2) : 0;

    correctWordsField.value = correctWords;
    incorrectWordsField.value = incorrectWords;
    accuracyWordsField.value = accuracyWords + "%";

//     document.getElementById("correct").value = correctWords;
// document.getElementById("Incorrect").value = incorrectWords;
// document.getElementById("accuracy").value = accuracyWords + "%";


    
    // Letters calculation
  
    var correctLetters = 0;
    var incorrectLetters = 0;
    var maxLength = Math.max(originalText.length, typedText.length);

    for (var i = 0; i < maxLength; i++) {
        if (typedText[i] === originalText[i]) correctLetters++;
        else incorrectLetters++;
    }

    // var letterAccuracy = (correctLetters / (correctLetters + incorrectLetters) * 100).toFixed(2);
    var letterAccuracy = (correctLetters + incorrectLetters > 0)
    ? ((correctLetters / (correctLetters + incorrectLetters)) * 100).toFixed(2)
    : 0;

    correctLettersField.value = correctLetters;
    incorrectLettersField.value = incorrectLetters;
    accuracyLettersField.value = letterAccuracy + "%";

   
    // Letters WPM
    
    let minutes = sec / 60;
    let wpm = minutes > 0 ? (correctLetters / 5 / minutes).toFixed(2) : 0;
    if (speed) speed.value = wpm + " WPM";

    // Reset timer
    sec = 0;
    showTime();
};

var isMuted = false;

document.getElementById("muteToggle").addEventListener("change", function () {
    isMuted = this.checked;

    let ans = document.querySelector(".copy_text");
    ans.focus();
    placeCaretAtEnd(ans);
});


   

// Key sound
var keySound = document.getElementById("keySound");
var isMuted = false;

document.getElementById("muteToggle").addEventListener("change", function(){
    isMuted = this.checked;
});

var keySound = document.getElementById("keySound");
var typingArea = document.querySelector(".copy_text");


typingArea.addEventListener("keypress", function () {
    if (!isMuted) {
        keySound.currentTime = 0;
        keySound.play();
    }
});



//cursor set to end
function placeCaretAtEnd(el) {
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
}

var demoText = document.querySelector(".demo_text");
var typingBox = document.querySelector(".copy_text");

typingBox.addEventListener("input", function () {

    let original = demoText.value;
    let typed = typingBox.innerText;

    let result = "";

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === original[i]) {
            result += `<span style="color:green">${typed[i]}</span>`;
        } else {
            result += `<span style="color:red">${typed[i] || ""}</span>`;
        }
    }

    typingBox.innerHTML = result;
    placeCaretAtEnd(typingBox);
});


 









