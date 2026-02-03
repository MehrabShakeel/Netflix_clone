// Global Variables
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 15; // Time per question in seconds
let bonusPoints = 0;

// Quiz Questions Array
const questions = [
    {
        question: "What is output of console.log(type of NaN)?",
        options: ["Number", "String", "Undefined", "Object"],
        correct_option: "Number"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "define"],
        correct_option: "const"
    },
    {
        question: "Which method is used to add an element at the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct_option: "push()"
    },
    {
        question: "What will `console.log(2 == '2')` output?",
        options: ["true", "false", "undefined", "error"],
        correct_option: "true"
    },
    {
        question: "What is the output of `typeof null`?",
        options: ["null", "undefined", "object", "string"],
        correct_option: "object"
    },
    {
        question: "Javascript is ?",
        options:["single-threaded","multi-threaded","both","none"],
        correct_option: "single-threaded"
    }
];

// Elements
const startButton = document.getElementById("start-btn");
const quizBox = document.getElementById("quiz-box");
const questionText = document.getElementById("question-text");
const optionBox = document.getElementById("options-box");
const nextButton = document.getElementById("next-btn");
const result = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const restartButton = document.getElementById("restart-btn");
const timerDisplay = document.getElementById("timer");

// Start Quiz
startButton.onclick = function() {
    document.getElementById('start-screen').style.display = 'none'; 
    quizBox.style.display = 'block';
    loadQuestion(currentIndex);
};

// Load a question
function loadQuestion(index) {
    const q = questions[index];
    questionText.innerText = q.question;
    optionBox.innerHTML = "";
    nextButton.classList.add("hidden");
    timeLeft = 15; // Reset timer for each question
    timerDisplay.innerText = "Time: " + timeLeft;
    
    // Start countdown timer
    timer = setInterval(function() {
        timeLeft--;
        timerDisplay.innerText = "Time: " + timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            // If time runs out, disable options and move to the next question
            optionButtons.forEach(function(btn) {
                btn.disabled = true;
            });
            nextButton.classList.remove("hidden");
        }
    }, 1000);

    q.options.forEach(function(option) {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("option");
        btn.onclick = function() {
            checkAnswer(option, q.correct_option);
        };
        optionBox.appendChild(btn);
    });
}

// Check answer and award bonus points based on time
function checkAnswer(chosen_option, right_option) {
    const optionButtons = document.querySelectorAll("#options-box button");

    // Stop the timer when an option is selected
    clearInterval(timer);

    optionButtons.forEach(function(btn) {
        btn.disabled = true;
        if (btn.innerText === right_option) {
            btn.classList.add("correct");
        }

        if (btn.innerText === chosen_option && chosen_option !== right_option) {
            btn.classList.add("wrong");
        }
    });

    // Increase score and award bonus points if answered quickly
    if (chosen_option === right_option) {
        score++;
        // Bonus points based on time taken to answer
        if (timeLeft >= 10) {
            bonusPoints = 2; // 2 bonus points if answered in < 10 seconds
        } else if (timeLeft >= 5) {
            bonusPoints = 1; // 1 bonus point if answered in < 10-5 seconds
        } else {
            bonusPoints = 0; // No bonus points if answered after 5 seconds
        }

        score += bonusPoints;
    }

    nextButton.classList.remove("hidden");
}

// Next Button Logic
nextButton.onclick = function() {
    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion(currentIndex);
        nextButton.classList.add("hidden");
    } else {
        // End of quiz, show result screen
        quizBox.style.display = 'none';
        result.style.display = 'block';
        finalScore.innerText = score + " / " + questions.length;
    }
};

// Restart Button Logic
restartButton.onclick = function() {
    currentIndex = 0;
    score = 0;
    result.style.display = 'none';
    quizBox.style.display = 'block';
    loadQuestion(currentIndex);
    nextButton.classList.add("hidden");
};
