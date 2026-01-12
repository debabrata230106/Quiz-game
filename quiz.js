let currentQuestionIndex = 0; // Tracks the current question being displayed

let questions = [
    // 'answer' is the 1-based index (1-4). 'marked' is null/1/2/3/4.
    {question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: 3, marked: null},
    {question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], answer: 2, marked: null},
    {question: "What is the largest mammal?", options: ["Hippopotamus", "Elephant", "Blue Whale", "Giraffe"], answer: 3, marked: null},
    {question: "Which language is primarily spoken in Brazil?", options: ["English", "Spanish", "Portuguese", "French"], answer: 3, marked: null},
    {question: "What is H₂O commonly known as?", options: ["Water", "Oxygen", "Hydrogen", "Salt"], answer: 1, marked: null},
    {question:"Which shape has three sides?",options:["Rectangle","Triangle","Square","Circle"],answer:2,marked:null},
    {question:"What do bees produce?",options:["Honey","Silk","Milk","Wax"],answer:1,marked:null},
    {question:"Which organ pumps blood throughout the body?",options:["Kidneys","Lungs","Brain","Heart"],answer:4,marked:null},
    {question:"Which animal is known for its black and white stripes?",options:["Lion","Panda","Tiger","Zebra"],answer:4,marked:null},
    {question: "Who wrote the play Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 2, marked: null}
];
const totalQuestions = questions.length;

// --- 1. DOM ELEMENTS (Crucial for visibility!) ---
const startQuizDiv = document.getElementById('start-quiz');
const quizBoxDiv = document.getElementById('quiz-box');
const resultBoxDiv = document.getElementById('result-box');
const startButton = document.getElementById('start-button');
const nextButton = document.getElementById('next-button');
const previousButton = document.getElementById('previous-button');
const restartButton = document.getElementById('restart-button');
const optionsContainer = document.getElementById('options-container');

// --- 2. HELPER FUNCTIONS (Visibility and Data Loading) ---

function loadQuizContent() {
    const currentQuestion = questions[currentQuestionIndex];

    // Load Question Text
    document.getElementById('question-text').innerText = currentQuestion.question;

    // Load Options
    currentQuestion.options.forEach((optionText, index) => {
        const optionNumber = index + 1;
        const optionSpan = document.getElementById(`option${optionNumber}`);
        const optionRadio = document.querySelector(`input[name="quiz"][value="${optionNumber}"]`);

        optionSpan.textContent = optionText;

        // Reset and re-check marked state
        optionRadio.checked = false;
        if (currentQuestion.marked === optionNumber) {
            optionRadio.checked = true;
        }
    });

    updateProgress();
    updateNavigationButtons();
}

function updateProgress() {
    document.getElementById('current-question').innerHTML = currentQuestionIndex + 1;
    const percentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    document.querySelector('#progress-bar div').style.width = `${percentage}%`;
}

function updateNavigationButtons() {
    const selected = document.querySelector('input[name="quiz"]:checked');
    nextButton.disabled = !selected && questions[currentQuestionIndex].marked === null;
    previousButton.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === totalQuestions - 1) {
        nextButton.innerText = "See Result";
    } else {
        nextButton.innerText = "Next Question";
    }
}

function saveAnswer() {
    const selected = document.querySelector('input[name="quiz"]:checked');
    if (selected) {
        questions[currentQuestionIndex].marked = parseInt(selected.value);
    }
}

function showResults() {
    let totalScore = 0;
    questions.forEach(q => {
        if (q.answer === q.marked) {
            totalScore++;
        }
    });

    document.getElementById('score').innerHTML = `${totalScore} / ${totalQuestions}`;
    const performanceElement = document.getElementById('performance');
    if (totalScore === totalQuestions) {
        performanceElement.innerHTML = "🎉 Excellent! You scored a perfect 5 out of 5!";
    } else if (totalScore >= totalQuestions / 2) {
        performanceElement.innerHTML = "Well Played. Try again for a better score.";
    } else {
        performanceElement.innerHTML = "You need to improve. Try again for a better score.";
    }

    // *** VISIBILITY TOGGLE 2: Quiz -> Result ***
    quizBoxDiv.hidden = true;    
    resultBoxDiv.hidden = false; 
}

// --- 3. EVENT LISTENERS (Visibility Triggers) ---

// Start Quiz Button
startButton.addEventListener('click', (event) => {
    event.preventDefault();
    
    // *** VISIBILITY TOGGLE 1: Start -> Quiz ***
    startQuizDiv.hidden = true; 
    quizBoxDiv.hidden = false;  

    currentQuestionIndex = 0;
    loadQuizContent();
});

// Next Question / See Result Button
nextButton.addEventListener('click', (event) => {
    event.preventDefault();

    saveAnswer();

    if (currentQuestionIndex === totalQuestions - 1) {
        showResults();
        return;
    }

    currentQuestionIndex++;
    loadQuizContent();
});

// Previous Question Button
previousButton.addEventListener('click', (event) => {
    event.preventDefault();

    if (currentQuestionIndex > 0) {
        saveAnswer(); 
        currentQuestionIndex--;
        loadQuizContent();
    }
});

// Radio Button Change Listener (Enables Next button)
optionsContainer.addEventListener('change', () => {
    updateNavigationButtons(); 
});

// Restart Quiz Button
restartButton.addEventListener('click', (event) => {
    event.preventDefault();

    // Reset game state
    questions.forEach(q => q.marked = null);
    currentQuestionIndex = 0;
    document.querySelector('#progress-bar div').style.width = '0%';

    // *** VISIBILITY TOGGLE 3: Result -> Start ***
    resultBoxDiv.hidden = true;  
    startQuizDiv.hidden = false; 
});


