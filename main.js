/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

// stap 1. de frontend link uit de html halen
let scaleLink = document.querySelector('a[href="#frontend"]');

//stap 2. een click event toevoegen aan de scaleLink
scaleLink.addEventListener('click', scaleClick);

//stap 4. animationend toegoegen aan de scaleLink
scaleLink.addEventListener('animationend', scaleClick);

//stap 3. door de event scaleClick te maken wordt er een class toegevoegd aan scaleLink
function scaleClick() {
  scaleLink.classList.toggle('frontendscaled');
}

//stap 1. de &link uit de html halen
let enLink = document.querySelector('a[href="#and"]');

//stap 2. een click event toevoegen aan enLink
enLink.addEventListener('click', enClick);

//stap 4. een animation end toevoegen aan enLink
enLink.addEventListener('animationend', enClick)

//stap 3. class toevoegen aan enLink
function enClick() {
  enLink.classList.toggle('andtranslated');
}

//development

let devshake = document.querySelector('a[href="#development"]');

devshake.addEventListener('dblclick', shakeClick);
devshake.addEventListener('animationend', shakeClick);

function shakeClick() {
  devshake.classList.toggle('shakingdev');
}


// sprint 5 link met focus

let counter = 0;

// gebruik een kleur, met die counter.
// misschien met een array.. ['red', 'blue', 'purple', étc..]

const colors = ["pink", "#9d7beb", "#050840"]

// zoek de link met querySel..

let sprintLink = document.querySelector('a[href="#sprint-5"]');

// luister naar click

sprintLink.addEventListener('focus', counterUp);

// bij elke click, verander counter + 1

let i = 0

function counterUp() {
  if (i > 2) {
    i = 0
  }

  counter = colors[i]
  sprintLink.style.backgroundColor = counter
  i = i + 1
  console.log(counter)
}

//fix mouseover

//fix link opzoeken in html
let textChangeLink = document.querySelector('a[href="#fix"]')

// mouseover en function toevoegen
textChangeLink.addEventListener('mouseover', changeit)
textChangeLink.addEventListener('mouseout', stopit)

function changeit() {
  textChangeLink.textContent = 'Hoi'
  textChangeLink.classList.add('changelink')
}

function stopit() {
  textChangeLink.textContent = 'Fix'
  textChangeLink.classList.remove('changelink')
}


//user button keyup
let userKeyup = document.querySelector('a[href="#user"]')

document.addEventListener('keyup', keychange)
document.addEventListener('keydown', keychangeback)

function keychange(event) {
  // console.log(event.key)
  userKeyup.classList.add('keyupcolor')
}

function keychangeback(e) {
  userKeyup.classList.remove('keyupcolor')
}

// The button rotate
// Stap 1: querySelector
let theBtn = document.querySelector('a[href="#the"]')

// Stap 2: addEventListener
theBtn.addEventListener("mouseout", rotateIt)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle..
function rotateIt() {
  theBtn.classList.add ("rotate")
}

theBtn.addEventListener("animationend", function(){
  theLink.classList.remove("rotate")
})

// flow buttnon mouse down & mouse up
// Stap 1: querySelector
let flowBtn = document.querySelector('a[href="#flow"]')

// Stap 2: addEventListener
flowBtn.addEventListener("mousedown", flipDown)
flowBtn.addEventListener("mouseup", flipUp)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle..
function flipDown() {
  flowBtn.classList.add("flip")
}

function flipUp() {
  flowBtn.classList.remove("flip")
}

flowBtn.addEventListener("animationend", function(){
  flowBtn.classList.remove("flip")
})

// interface button 
// Stap 1: querySelector 
let interfaceBtn = document.querySelector('a[href="#interface"]')

// Stap 2: addEventListener 
document.addEventListener("keydown", () => {
// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
  interfaceBtn.classList.add('blowup')
});

document.addEventListener("keyup", () => {
// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
  interfaceBtn.classList.remove('blowup')
});

// events button 
let eventBtn = document.querySelector('a[href="#events"]')
let scale = 1

eventBtn.addEventListener("wheel", (event) => {
  event.preventDefault();

  scale += event.deltaY * -0.01;

  scale = Math.min(Math.max(0.125, scale), 99);

  eventBtn.style.transform = `scale(${scale})`

} )

// interaction button
// Stap 1: querySelector 
const interactionBtn = document.querySelector('a[href="#interaction"]')

// Stap 2: addEventListener 
interactionBtn.addEventListener("mousemove", function (event) {
  // Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
  interactionBtn.classList.add("hover-gradient");
  
  // zoeken waar de muis is
  const x = event.offsetX;
  const y = event.offsetY;

  // custom property
  interactionBtn.style.setProperty("--x", x + "px");
  interactionBtn.style.setProperty("--y", y + "px");
});

// Stap 2: addEventListener 
interactionBtn.addEventListener("mouseout", function () {
  // Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
  interactionBtn.classList.remove("hover-gradient");
})
