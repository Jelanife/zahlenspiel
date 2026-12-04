/*
    The is a simple game to help English speakers learn german numbers
*/
//List of German words for numbers 0-19, indices correspond to the number
var numberListZeroToNineteen = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 
                        'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf',
                        'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn',
                        'siebzehn', 'achtzehn', 'neunzehn'];

//compute the german word for a number between 0 and 99
function numberToWord0To99( number ){
    var tensPlace = 0;
    while ( tensPlace < 10 ) { 
        if ( number - 10 * tensPlace < 10 ){
            break;
        }
        tensPlace++;
    }
    var onesPlace = number % 10;
    var onesPlaceText = "";
    if (onesPlace != 0){
        onesPlaceText = numberListZeroToNineteen[onesPlace] + "und";
    }
    switch (tensPlace) {
        case 0:
            return numberListZeroToNineteen[number];
        case 1:
            return numberListZeroToNineteen[number];
        case 2:
            return onesPlaceText + 'zwazig';
        case 3:
            return onesPlaceText + 'dreißig';
        case 4:
            return onesPlaceText + 'vierzig';
        case 5:
            return onesPlaceText + 'fünfzig';
        case 6:
            return onesPlaceText + 'sechzig';
        case 7:
            return numberListZeroToNineteen[onesPlace] + 'siebzig';
        case 8:
            return numberListZeroToNineteen[onesPlace] + 'achtzig';
        case 9:
            return numberListZeroToNineteen[onesPlace] + 'neunzig';
    }   
}

//compute the german word for a number between 0 and 999
function numberToWord0To999 ( number ){
    var hundredsPlace = 0;
    while (hundredsPlace < 1000){
        if ( number - hundredsPlace * 100 < 100 ){
            break;
        }
        hundredsPlace++;
    } 
    var last99 = number % 100;
    switch (hundredsPlace){
        case 0:
            return numberToWord0To99(number);
        case 1:
            if (last99 === 0){
                return 'einhundert';
            } else {
                return 'einhundertund' + numberToWord0To99(last99);
            }
        case 2:
            if (last99 === 0){
                return 'zweihundert';
            } else {
                return 'zweihundertund' + numberToWord0To99(last99);
            }
        case 3:
            if (last99 === 0){
                return 'dreihundert';
            } else {
                return 'dreihundertund' + numberToWord0To99(last99);
            }
        case 4:
            if (last99 === 0){
                return 'vierhundert';
            } else {
                return 'vierhundertund' + numberToWord0To99(last99);
            }
        case 5:
            if (last99 === 0){
                return 'fünfhundert';
            } else {
                return 'fünfhundertund' + numberToWord0To99(last99);
            }
        case 6:
            if (last99 === 0){
                return 'sechshundert';
            } else {
                return 'sechshundertund' + numberToWord0To99(last99);
            }
        case 7:
            if (last99 === 0){
                return 'siebbenhundert';
            } else {
                return 'siebenhundertund' + numberToWord0To99(last99);
            }
        case 8:
            if (last99 === 0){
                return 'achthundert';
            } else {
                return 'achthundertund' + numberToWord0To99(last99);
            }
        case 9:
            if (last99 === 0){
                return 'neunhundert';
            } else {
                return 'neunhundertund' + numberToWord0To99(last99);
            }
    }
}

function numberToWord( number ){
    //compute the words for % 1000
    var below1000 = number % 1000;
    var below1000String = numberToWord0To999(below1000);
    if (number < 1000){
        return below1000String;
    }
    if (number == 1000000){
        return 'eine million'
    }
    if (number > 1000000){
        return 'Die Nummer ist zu groß!';
    }
    //compute words for the part larger than 999
    
    //shift the thousands right
    var numberOfThousands = (number - below1000) / 1000;
    switch (numberOfThousands){
        case 1:
            return 'eintausendund' + below1000String;
        default:
            var thousandsString = numberToWord0To999(numberOfThousands);
            return thousandsString + 'tausedund' + below1000String;
    }
    //combine words and return value
}

function shuffleArray(array){
    var shuffledArray = []
    var startLength = array.length;
    for (var i = 0; i < startLength; i++){
        var item = array.shift();
        var randomIndex = Math.round(Math.random() * shuffledArray.length);
        shuffledArray.splice(randomIndex, 0, item);
    }
    return shuffledArray;
}


/*To do
/Features to Add
//Add High Score
//add mobile support (dynamic game dimensions)
//->
/Bugs to fix
//the reset screen doesn't appear until the user clicks after loosing
//sometimes the countdown doesn't end...
*/

//countdown Bar starting parameters
var countdownWidth = 450;
var countdownHeight = 30;

//difficulty Params
var lowerBound = 0;
var upperBound = 20;
var countdownSpeed = 1;

//Color Parameters
var promptNumberColor = "#0099ff";
var promptTextColor = "white";
var answerButtonColor = "#66ccff";
var answerTextColor = "black";
var backgroundColor = "#ffccff"
var strokeColor = "black";

//Sprite Variables
var countdown;
var score;
var timeSinceStart = 0;
var gameState;
var startScreen;
var retryScreen;

function setDifficulty(){
    var radios = document.getElementsByName("diff");
    for (var i = 0; i < radios.length; i++){
        if(radios[i].checked) {
            countdownSpeed = i+1;
            break;
        }
    }
}

var NumberTranslation = function(number){
    this.number = number;
    this.translation = numberToWord(number);
}

var numbers = {
    numberInRange : function(){
        var returnNumber = Math.random() * (upperBound - lowerBound) + lowerBound
        returnNumber = Math.round(returnNumber);
        //console.log(returnNumber);
        return returnNumber;
    },
    refresh : function(){
        //generate new prompt and solution numbers
        var freshPromptNumber = this.numberInRange(lowerBound, upperBound);
        var freshSolutionNumbers = [freshPromptNumber];
        while ( freshSolutionNumbers.length < 4){
            var newSolutionNumber = this.numberInRange(lowerBound, upperBound);
            if( !freshSolutionNumbers.includes(newSolutionNumber)){
                freshSolutionNumbers.push(newSolutionNumber);
            }
        }
        //shuffle the solution array
        freshSolutionNumbers = shuffleArray(freshSolutionNumbers);
        //assign german words and update promptNumber and solutionNumbers
        this.promptNumber = new NumberTranslation(freshPromptNumber);
        this.solutionButtons= [];
        var buttonStart = 225;
        for (var i = 0; i < 4; i++){
            var pushNumber = new NumberTranslation(freshSolutionNumbers[i]);
            var buttonWidth = 450;
            var buttonHeight = 80;
            var buttonColor = answerButtonColor;
            var buttonY = buttonStart + i * (buttonHeight + 20);
            var newButton = new AnswerButton(buttonWidth, buttonHeight,
                                          buttonColor, 25, buttonY, pushNumber, 0);
            this.solutionButtons.push(newButton);
        }
    },
    update : function(){
        canvasWidth = myGameArea.canvas.width;
        ctx = myGameArea.context;
        ctx.fillStyle = promptNumberColor;
        ctx.fillRect(25, 100, 450, 100);
        ctx.strokeStyle = "black";
        ctx.strokeRect(25, 100, 450, 100);
        ctx.font = "30px Ariel";
        ctx.textAlign ="center";
        ctx.fillStyle = promptTextColor;
        ctx.fillText(this.promptNumber.translation, canvasWidth/2, 161 );
        //draw each button solution buttons
        for (var i = 0; i < 4; i++){
            this.solutionButtons[i].update();
        }
    },
    inButton : function(x, y){
        for ( var i = 0; i < 4; i++){
            var curButton = this.solutionButtons[i];
            if (curButton.x < x && curButton.y < y
                    && curButton.width + curButton.x > x
                    && curButton.height + curButton.y > y){
                return curButton;
            }
        }
        return null;
    },
    matchesPrompt : function(number){
        if (number.number == this.promptNumber.number){
            return true;
        } else {
            return false;
        }
    },
    debug : function(param){
        console.log(param);
    }

}

function startGame() {
    setDifficulty();
    console.log(countdownSpeed);
    upperBoundElement = document.getElementById("upperBound");
    lowerBoundElement = document.getElementById("lowerBound");
    upperBound = parseInt(upperBoundElement.value, 10);
    lowerBound = parseInt(lowerBoundElement.value, 10);
    
    if (upperBound - lowerBound < 5){
        upperBoundElement.value = "20";
        lowerBoundElement.value = "0";
        upperBound = 0;
        lowerBound = 20;
    }
   
    countdown = new Countdown(450, 30, "red", 25, 40);
    score = new Score();
    gameState = new GameState();
    startScreen = new StartScreen();
    retryScreen = new RetryScreen();
    myGameArea.start();
    gameState.state = "start";
    numbers.refresh(0,10);
}

function restartGame() {
    setDifficulty();
    upperBoundElement = document.getElementById("upperBound");
    lowerBoundElement = document.getElementById("lowerBound");
    upperBound = parseInt(upperBoundElement.value, 10);
    lowerBound = parseInt(lowerBoundElement.value, 10);
    console.log(countdownSpeed);
    
    if (upperBound - lowerBound < 4){
        upperBoundElement.value = "20";
        lowerBoundElement.value = "0";
        alert("Upper bound must be at least 4 greater than lower bound!");
        upperBound = 0;
        lowerBound = 20;
    }
    countdown = new Countdown(450, 30, "red", 25, 40);
    countdown.resetCountdown();
    score = new Score();
    gameState = new GameState();
    startScreen = new StartScreen();
    retryScreen = new RetryScreen();
    gameState.state = "playing";
    numbers.refresh(0,10);
}

function clickHandler(event){
    var x = event.pageX;
    var y = event.pageY;
    if (gameState.state == "playing"){
        var clickedButton = numbers.inButton(x,y);
        if (clickedButton){
            if (numbers.matchesPrompt(clickedButton.number)){
                numbers.refresh();
                score.numCorrect++;
                countdown.addTime(4);
            } else {
                countdown.removeTime(1.2);
            }
        }
    } else if (gameState.state == "start"){
        gameState.state = "playing";
    } else if (gameState.state == "retry"){
        gameState.state = "playing";
        restartGame();
    }
}

var myGameArea = {
    canvas : document.getElementById("game_canvas"),
    start : function() {
        //this.canvas.width = 480;
        ///this.canvas.height = 270;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        this.interval = setInterval(updateGameArea, 20);
        
        //set up onclick listener
        this.canvas.addEventListener('click', function(){
                               clickHandler(event)}, false);
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.context.fillStyle = backgroundColor;
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

function Countdown(width, height, color, x, y) {
    this.width = width;
    this.height = height;
    this.x = x;
    this.y = y;
    this.addTime = function(seconds){
        var pixelsToAdd = Math.round(50*seconds);
        var newWidth = this.width + pixelsToAdd;
        if (newWidth > countdownWidth){
            newWidth = countdownWidth;
        }
        this.width = newWidth;
    }
    this.removeTime = function(seconds){
        var pixelsToRemove = Math.round(50*seconds);
        var newWidth = this.width - pixelsToRemove;
        if (newWidth < 0){
            newWidth = 0;
        }
        this.width = newWidth;
    }
    this.resetCountdown = function(){
        this.width = countdownWidth;
    }
    this.update = function(){
        ctx = myGameArea.context;
        if (gameState.state == "playing"){
            
            ctx.fillStyle = "grey";
            ctx.fillRect(this.x, this.y, countdownWidth, countdownHeight);
            ctx.fillStyle = color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.strokeStyle = strokeColor;
            ctx.strokeRect(this.x, this.y, countdownWidth, countdownHeight);
            if (this.width - 1 >= 0){
                this.width-=countdownSpeed;
            }
            if (this.width === 0){
                ctx.strokeStyle = strokeColor;
                ctx.strokeRect(this.x, this.y, countdownWidth, countdownHeight);
                gameState.state = "retry";
            }
        }
        if (gameState.state == "start" || gameState.states == "retry"){
            ctx.fillStyle = "grey";
            ctx.fillRect(this.x, this.y, countdownWidth, countdownHeight);
            ctx.fillStyle = color;
            ctx.strokeStyle = strokeColor;
            ctx.strokeRect(this.x, this.y, countdownWidth, countdownHeight);
        }
    }
}

function Score(x,y) {
    this.x = x;
    this.y = y;
    this.numCorrect = 0;
    this.update = function() {
        ctx = myGameArea.context;
        ctx.font = "20px Ariel";
        ctx.fillStyle = "black";
        ctx.textAlign = "left";
        ctx.fillText("Points/Punkte: " + this.numCorrect, 25, 25)
    }
}

function AnswerButton(width, height, color, x, y, number, mode){
    this.color = color;
    this.width = width;
    this.height = height;
    this.x = x;
    this.y = y;
    this.number = number;
    this.mode = mode;
    this.update = function(){
        ctx = myGameArea.context;
        //draw button rectangle
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.strokeStyle = strokeColor;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
        //draw button text
        fontSize = Math.round(this.height/2).toString();
        ctx.font = "30px Ariel";
        ctx.fillStyle = answerTextColor;
        ctx.fillText(this.number.number, 250, this.y + this.height/2 +5);
    }
    
}

function updateGameArea() {
    myGameArea.clear();
    if (gameState.state == "start"){
        numbers.update();
        score.update();
        countdown.update();
        startScreen.update();
    }
    if (gameState.state == "playing"){
        countdown.update();
        numbers.update();
        score.update();
    }
    if (gameState.state == "retry"){
        numbers.update();
        score.update();
        retryScreen.update();
        countdown.update();
    }
    timeSinceStart += 20
}

function GameState(){
    this.init = function (){
        this.state = "start"
    }
    this.setPlaying = function(){
        this.state = "playing"
    }
    this.tryAgain = function(){
        this.state = "retry";
    }
}

function StartScreen(){
    this.height = 450;
    this.width = 400;
    this.x = 50;
    this.y = 125;
    this.color = "white";
    var messageStartY = 275;
    var message1 = "Click the right number before time runs out.\n";
    var message2 = "Click anywhere to start";
    var message3 = "Klicken Sie auf die richtige Nummer,";
    var message4 = "bevor die Zeit abläuft!";
    var message5 = "Klicken Sie auf eine beliebige Stelle,";
    var message6 = "um zu beginnen.";
    
    this.isButton = function(x,y){
        //return true if (x,y) is inside the button
    }
    this.update = function(){
        var ctx = myGameArea.context;
        ctx.fillStyle = "white";
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.strokeStyle = "black";
        ctx.strokeRect(this.x, this.y, this.width, this.height);
        ctx.font = "15pt Ariel";
        ctx.textAlign = "center";
        ctx.fillStyle = "black";
        ctx.fillText(message1, 250, messageStartY);
        ctx.fillText(message2, 250, messageStartY+25);
        ctx.fillText(message3, 250, messageStartY+75);
        ctx.fillText(message4, 250, messageStartY+100);
        ctx.fillText(message5, 250, messageStartY+125);
        ctx.fillText(message6, 250, messageStartY+150);
    }
}

function RetryScreen(){
    this.height = 450;
    this.width = 400;
    this.x = 50;
    this.y = 125;
    this.color = "white";
    var messageStartY = 275;
    var message1 = "You ran out of time\n";
    var message2 = "Click anywhere to play again";
    var message3 = "Du hast keine Zeit mehr.\n";
    var message4 = "Möchten Sie noch einmal spielen?"
    this.isButton = function(x,y){
        //return true if (x,y) is inside the button
    }
    this.update = function(){
        var ctx = myGameArea.context;
        ctx.fillStyle = "white";
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.strokeStyle = "black";
        ctx.strokeRect(this.x, this.y, this.width, this.height);
        ctx.font = "15pt Ariel";
        ctx.textAlign = "center";
        ctx.fillStyle = "black";
        ctx.fillText(message1, 250, messageStartY);
        ctx.fillText(message2, 250, messageStartY + 25);
        ctx.fillText(message3, 250, messageStartY + 75);
        ctx.fillText(message4, 250, messageStartY + 100);
    }
}
startGame();
