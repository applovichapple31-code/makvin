const texts = [
"Practice every day and your typing speed will become faster and more accurate.",
"Programming is the art of solving problems with logic patience and creativity.",
"The quick brown fox jumps over the lazy dog while everyone watches carefully.",
"Success comes from discipline consistency and never giving up on your dreams.",
"Typing fast is useful for programmers students writers and many other professions."
];

const quote = document.getElementById("quote");
const input = document.getElementById("input");

const timer = document.getElementById("timer");
const wpm = document.getElementById("wpm");
const errors = document.getElementById("errors");
const accuracy = document.getElementById("accuracy");

const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalErrors = document.getElementById("finalErrors");
const typedLetters = document.getElementById("typedLetters");

const progressBar = document.getElementById("progressBar");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const newTextBtn = document.getElementById("newTextBtn");

let currentText = "";
let started = false;
let time = 60;
let interval = null;

let mistakes = 0;
let correct = 0;

function loadText(){

currentText = texts[Math.floor(Math.random()*texts.length)];

quote.innerHTML="";

currentText.split("").forEach(letter=>{

const span=document.createElement("span");
span.innerText=letter;
quote.appendChild(span);

});

quote.querySelector("span").classList.add("current");

input.value="";

mistakes=0;
correct=0;

errors.innerText=0;
wpm.innerText=0;
accuracy.innerText="100%";

progressBar.style.width="0%";

}

loadText();

function startTimer(){

interval=setInterval(()=>{

time--;

timer.innerText=time;

if(time<=0){

clearInterval(interval);

finishGame();

}

},1000);

}

function finishGame(){

input.disabled=true;

finalWpm.innerText=wpm.innerText;

finalAccuracy.innerText=accuracy.innerText;

finalErrors.innerText=mistakes;

typedLetters.innerText=correct;

}input.addEventListener("input", () => {

if (!started) {
started = true;
startTimer();
}

const letters = quote.querySelectorAll("span");
const value = input.value.split("");

mistakes = 0;
correct = 0;

letters.forEach((letter, index) => {

const char = value[index];

letter.classList.remove("correct");
letter.classList.remove("wrong");
letter.classList.remove("current");

if (char == null) {

letter.classList.add("current");

} else if (char === letter.innerText) {

letter.classList.add("correct");
correct++;

} else {

letter.classList.add("wrong");
mistakes++;

}

});

const total = value.length;

let acc = 100;

if (total > 0) {
acc = Math.round((correct / total) * 100);
}

accuracy.innerText = acc + "%";
errors.innerText = mistakes;

const words = correct / 5;
const minutes = (60 - time) / 60;

if (minutes > 0) {

wpm.innerText = Math.round(words / minutes);

}

progressBar.style.width =
(correct / currentText.length) * 100 + "%";

if (correct === currentText.length) {

clearInterval(interval);

finishGame();

}

});

startBtn.addEventListener("click", () => {

time = 60;

timer.innerText = 60;

started = false;

input.disabled = false;

input.focus();

clearInterval(interval);

loadText();

});restartBtn.addEventListener("click", () => {

clearInterval(interval);

time = 60;
started = false;

timer.innerText = "60";
wpm.innerText = "0";
errors.innerText = "0";
accuracy.innerText = "100%";

progressBar.style.width = "0%";

input.disabled = false;
input.value = "";
input.focus();

loadText();

});

newTextBtn.addEventListener("click", () => {

clearInterval(interval);

time = 60;
started = false;

timer.innerText = "60";
wpm.innerText = "0";
errors.innerText = "0";
accuracy.innerText = "100%";

progressBar.style.width = "0%";

input.disabled = false;
input.value = "";

loadText();

});

document.addEventListener("keydown", (e) => {

if (e.key === "Escape") {

restartBtn.click();

}

});

window.onload = () => {

loadText();

input.focus();

};

function resetStats(){

mistakes = 0;
correct = 0;

errors.innerText = "0";
wpm.innerText = "0";
accuracy.innerText = "100%";

progressBar.style.width = "0%";

}

function celebrate(){

document.querySelector(".container").animate([

{
transform:"scale(1)"
},

{
transform:"scale(1.02)"
},

{
transform:"scale(1)"
}

],{

duration:500

});

}

function finishGame(){

input.disabled = true;

finalWpm.innerText = wpm.innerText;
finalAccuracy.innerText = accuracy.innerText;
finalErrors.innerText = mistakes;
typedLetters.innerText = correct;

celebrate();

alert(
"🎉 Поздравляем!\n\n" +
"WPM: " + wpm.innerText +
"\nТочность: " + accuracy.innerText +
"\nОшибки: " + mistakes
);

}