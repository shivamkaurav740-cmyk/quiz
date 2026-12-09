// ===============================
// QUESTIONS
// ===============================

const questions = [

    {
        question: "What is the capital of France?",

        options: [
            "Berlin",
            "Madrid",
            "Paris",
            "Rome"
        ],

        correctAnswer: 2
    },


    {
        question: "What is the largest planet in our solar system?",

        options: [
            "Earth",
            "Jupiter",
            "Saturn",
            "Uranus"
        ],

        correctAnswer: 1
    },


    {
        question: "What is the smallest planet in our solar system?",

        options: [
            "Earth",
            "Mars",
            "Saturn",
            "Mercury"
        ],

        correctAnswer: 3
    },


    {
        question: "What is the largest ocean on Earth?",

        options: [
            "Atlantic",
            "Pacific",
            "Indian",
            "Arctic"
        ],

        correctAnswer: 1
    },


    {
        question: "What is the capital of Japan?",

        options: [
            "Seoul",
            "Beijing",
            "Tokyo",
            "Bangkok"
        ],

        correctAnswer: 2
    },


    {
        question: "Which is the largest continent in the world?",

        options: [
            "Africa",
            "Asia",
            "Europe",
            "North America"
        ],

        correctAnswer: 1
    },


    {
        question: "Which element is represented by the chemical symbol 'O'?",

        options: [
            "Gold",
            "Osmium",
            "Oxygen",
            "Silver"
        ],

        correctAnswer: 2
    },


    {
        question: "Which planet is known as the Red Planet?",

        options: [
            "Venus",
            "Mars",
            "Jupiter",
            "Saturn"
        ],

        correctAnswer: 1
    },


    {
        question: "What is the currency of the United Kingdom?",

        options: [
            "Dollar",
            "Euro",
            "Pound Sterling",
            "Yen"
        ],

        correctAnswer: 2
    },


    {
        question: "Who painted the Mona Lisa?",

        options: [
            "Pablo Picasso",
            "Leonardo da Vinci",
            "Vincent van Gogh",
            "Michelangelo"
        ],

        correctAnswer: 1
    }

];


// ===============================
// VARIABLES
// ===============================

let currentQuestion = 0;

let score = 0;

let answered = false;

let playerName = "";


// ===============================
// HTML ELEMENTS
// ===============================

const startBox =
    document.getElementById("start-box");

const startButton =
    document.getElementById("start-btn");

const playerNameInput =
    document.getElementById("player-name");


const quizBox =
    document.getElementById("quiz-box");

const resultBox =
    document.getElementById("result-box");


const questionNumber =
    document.getElementById("question-number");

const questionElement =
    document.getElementById("question");


const optionButtons =
    document.querySelectorAll(".option-btn");


const nextButton =
    document.getElementById("next-btn");


const playerResult =
    document.getElementById("player-result");


const finalScore =
    document.getElementById("final-score");


const percentageText =
    document.getElementById("percentage");


const gradeText =
    document.getElementById("grade");


const restartButton =
    document.getElementById("restart-btn");


// ===============================
// INITIAL SCREEN
// ===============================

quizBox.style.display = "none";

resultBox.style.display = "none";


// ===============================
// START QUIZ
// ===============================

startButton.addEventListener("click", () => {

    playerName =
        playerNameInput.value.trim();


    // Check name
    if (playerName === "") {

        alert("Please enter your name!");

        return;
    }


    // Hide start screen
    startBox.style.display = "none";


    // Show quiz
    quizBox.style.display = "block";


    // Start first question
    showQuestion();

});


// ===============================
// SHOW QUESTION
// ===============================

function showQuestion() {

    answered = false;


    const question =
        questions[currentQuestion];


    // Question number

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;


    // Question text

    questionElement.textContent =
        question.question;


    // Options

    optionButtons.forEach((button, index) => {

        button.textContent =
            `${index + 1}. ${question.options[index]}`;


        button.disabled = false;


        button.style.backgroundColor =
            "white";


        button.style.color =
            "black";


        button.style.borderColor =
            "#dddddd";

    });


    // Disable Next button
    nextButton.disabled = true;

}


// ===============================
// CHECK ANSWER
// ===============================

optionButtons.forEach((button, index) => {

    button.addEventListener("click", () => {


        // Prevent multiple answers

        if (answered) {

            return;
        }


        answered = true;


        const question =
            questions[currentQuestion];


        // Correct answer

        if (index === question.correctAnswer) {

            button.style.backgroundColor =
                "#28a745";

            button.style.color =
                "white";


            score++;

        }


        // Wrong answer

        else {

            button.style.backgroundColor =
                "#dc3545";

            button.style.color =
                "white";


            // Show correct answer

            optionButtons[
                question.correctAnswer
            ].style.backgroundColor =
                "#28a745";


            optionButtons[
                question.correctAnswer
            ].style.color =
                "white";

        }


        // Disable all options

        optionButtons.forEach(btn => {

            btn.disabled = true;

        });


        // Enable next button

        nextButton.disabled = false;

    });

});


// ===============================
// NEXT QUESTION
// ===============================

nextButton.addEventListener("click", () => {


    currentQuestion++;


    if (
        currentQuestion <
        questions.length
    ) {

        showQuestion();

    }

    else {

        showResult();

    }

});


// ===============================
// SHOW RESULT
// ===============================

function showResult() {


    // Hide quiz

    quizBox.style.display =
        "none";


    // Show result

    resultBox.style.display =
        "block";


    // Player name

    playerResult.textContent =
        `Great job, ${playerName}!`;


    // Score

    finalScore.textContent =
        `${score} / ${questions.length}`;


    // Percentage

    const percentage =
        (score / questions.length) * 100;


    percentageText.textContent =
        `Percentage: ${percentage}%`;


    // Grade

    let grade;


    if (percentage >= 90) {

        grade = "A+";

    }

    else if (percentage >= 80) {

        grade = "A";

    }

    else if (percentage >= 70) {

        grade = "B";

    }

    else if (percentage >= 60) {

        grade = "C";

    }

    else if (percentage >= 50) {

        grade = "D";

    }

    else {

        grade = "F";

    }


    gradeText.textContent =
        `Grade: ${grade}`;

}


// ===============================
// PLAY AGAIN
// ===============================

restartButton.addEventListener("click", () => {


    // Reset values

    currentQuestion = 0;

    score = 0;

    answered = false;


    // Hide result

    resultBox.style.display =
        "none";


    // Show start screen

    startBox.style.display =
        "block";


    // Clear name

    playerNameInput.value =
        "";


    // Hide quiz

    quizBox.style.display =
        "none";

});