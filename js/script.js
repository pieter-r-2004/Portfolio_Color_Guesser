// console.log("Hello, world!");
let doelKleur = { r: 0, g: 0, b: 0 };
// we gaan een functie maken die automatisch
// wordt uitgevoerd als de pagina is geladen
// die functie noemen we init
 
let points = 0;

function init() {
    console.log("init");
    // console.log(doelKleur);
    maakRandomKleur();
    console.log(doelKleur);
    let guessButton = document.getElementById("guessbutton");
    let resultText = document.getElementById("result");

    guessButton.addEventListener("click", calculateScore);
    
    // maak een variabele voor de div RandomColor
    // en koppel deze aan de div
    let randomColorDiv = document.getElementById("randomColor");
   
    // stel de achtergrondkleur in met javascript
    randomColorDiv.style.backgroundColor =
        `rgb(${doelKleur.r},${doelKleur.g},${doelKleur.b})`;
 
 
    let redSlider = document.getElementById("red");
    let greenSlider = document.getElementById("green");
    let blueSlider = document.getElementById("blue");
    let guessColorDiv = document.getElementById("guessColor");
    let redValueSpan = document.getElementById("redslider");
    let greenValueSpan = document.getElementById("greenslider");
    let blueValueSpan = document.getElementById("blueslider");
    let redMinus = document.getElementById("red-minus");
    let redPlus = document.getElementById("red-plus");
    let greenMinus = document.getElementById("green-minus");
    let greenPlus = document.getElementById("green-plus");
    let blueMinus = document.getElementById("blue-minus");
    let bluePlus = document.getElementById("blue-plus");

    redSlider.addEventListener('input', updateGuessPreview);
    greenSlider.addEventListener('input', updateGuessPreview);
    blueSlider.addEventListener('input', updateGuessPreview);

    redMinus.addEventListener('click', () => adjustSlider(redSlider, -1));
    redPlus.addEventListener('click', () => adjustSlider(redSlider, 1));
    greenMinus.addEventListener('click', () => adjustSlider(greenSlider, -1));
    greenPlus.addEventListener('click', () => adjustSlider(greenSlider, 1));
    blueMinus.addEventListener('click', () => adjustSlider(blueSlider, -1));
    bluePlus.addEventListener('click', () => adjustSlider(blueSlider, 1));

    function adjustSlider(slider, delta) {
        let newValue = Math.min(255, Math.max(0, parseInt(slider.value, 10) + delta));
        slider.value = newValue;
        updateGuessPreview();
    }

    function updateGuessPreview() {
        let r = parseInt(redSlider.value, 10);
        let g = parseInt(greenSlider.value, 10);
        let b = parseInt(blueSlider.value, 10);
        console.log('updateGuessPreview', { r, g, b });

        guessColorDiv.style.backgroundColor = `rgb(${r},${g},${b})`;
        redValueSpan.textContent = r;
        greenValueSpan.textContent = g;
        blueValueSpan.textContent = b;
    }

    function calculateScore() {
        let r = parseInt(redSlider.value, 10);
        let g = parseInt(greenSlider.value, 10);
        let b = parseInt(blueSlider.value, 10);

        let diffR = Math.abs(doelKleur.r - r);
        let diffG = Math.abs(doelKleur.g - g);
        let diffB = Math.abs(doelKleur.b - b);

        let max = 255;

        let scoreR = 100 - (diffR / max * 100);
        let scoreG = 100 - (diffG / max * 100);
        let scoreB = 100 - (diffB / max * 100);

        scoreR = Math.round(scoreR);
        scoreG = Math.round(scoreG);
        scoreB = Math.round(scoreB);

        let totalScore = Math.round((scoreR + scoreG + scoreB) / 3);

        if (totalScore < 75) {
            points -= 1;
        } else if (totalScore >= 75 && totalScore < 90) {
            points += 1;
        } else if (totalScore >= 90) {
            points += 2;
        }

        let pointsText = document.getElementById("points");
        pointsText.textContent = `punten: ${points}`;


        resultText.textContent =
            `Correct values were Red: ${doelKleur.r}, Green: ${doelKleur.g}, Blue: ${doelKleur.b}\n` +
            `Your guesses were Red: ${r}, Green: ${g}, Blue: ${b}\n` +
            `Red score: ${scoreR}%, Green score: ${scoreG}%, Blue score: ${scoreB}%\n` +
            `Total score: ${totalScore}%`;

        // nieuwe random kleur maken na het raden
        maakRandomKleur();

        // update de achtergrondkleur van de target kleur
        randomColorDiv.style.backgroundColor =
            `rgb(${doelKleur.r},${doelKleur.g},${doelKleur.b})`;

        // sliders resetten
        redSlider.value = 128;
        greenSlider.value = 128;
        blueSlider.value = 128;

        // preview updaten
        updateGuessPreview();
    }

    // initial preview update
    updateGuessPreview();
}
 
 
function updateGuessPreview() {
    console.log('updateGuessPreview');
}
 
 
// een variabele voor de randomKleur
// rgb-waarden
 
// een random kleur is 3 random getallen van 0 - 255
function randomGetal(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
 
function maakRandomKleur() {
    doelKleur = {
        r: randomGetal(0, 255),
        g: randomGetal(0, 255),
        b: randomGetal(0, 255),
    };
}

window.addEventListener("load", init);