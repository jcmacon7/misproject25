// Trivia questions database
const triviaData = {
    "Science": {
        easy: [
            {
                question: "What planet is known as the Red Planet?",
                options: ["Mars", "Venus", "Jupiter", "Mercury"],
                correct: 0,
                points: 100
            },
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Ag", "Au", "Ge"],
                correct: 2,
                points: 100
            },
            // Add more easy science questions
        ],
        medium: [
            {
                question: "What is the speed of light in kilometers per second (approximate)?",
                options: ["200,000", "300,000", "400,000", "500,000"],
                correct: 1,
                points: 200
            },
            // Add more medium science questions
        ],
        hard: [
            {
                question: "What is the half-life of Carbon-14?",
                options: ["4,730 years", "5,730 years", "6,730 years", "7,730 years"],
                correct: 1,
                points: 300
            },
            // Add more hard science questions
        ]
    },
    "History": {
        easy: [
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correct: 2,
                points: 100
            },
            // Add more easy history questions
        ],
        medium: [
            {
                question: "Who was the first Emperor of China?",
                options: ["Qin Shi Huang", "Sun Tzu", "Confucius", "Wu Zetian"],
                correct: 0,
                points: 200
            },
            // Add more medium history questions
        ],
        hard: [
            {
                question: "Which ancient civilization built the city of Teotihuacan?",
                options: ["Aztecs", "Mayans", "Olmecs", "Unknown"],
                correct: 3,
                points: 300
            },
            // Add more hard history questions
        ]
    },
    "Geography": {
        easy: [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2,
                points: 100
            },
            // Add more easy geography questions
        ],
        medium: [
            {
                question: "Which river is the longest in the world?",
                options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
                correct: 1,
                points: 200
            },
            // Add more medium geography questions
        ],
        hard: [
            {
                question: "Which country is located in both Asia and Europe?",
                options: ["Russia", "Turkey", "Kazakhstan", "All of these"],
                correct: 3,
                points: 300
            },
            // Add more hard geography questions
        ]
    },
    "Technology": {
        easy: [
            {
                question: "What does CPU stand for?",
                options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Computer Processing Unit"],
                correct: 0,
                points: 100
            },
            // Add more easy technology questions
        ],
        medium: [
            {
                question: "Which programming language was created by James Gosling?",
                options: ["Python", "Java", "C++", "Ruby"],
                correct: 1,
                points: 200
            },
            // Add more medium technology questions
        ],
        hard: [
            {
                question: "What is the time complexity of a binary search?",
                options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
                correct: 2,
                points: 300
            },
            // Add more hard technology questions
        ]
    },
    "Movies": {
        easy: [
            {
                question: "Who played Iron Man in the Marvel Cinematic Universe?",
                options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
                correct: 1,
                points: 100
            },
            // Add more easy movie questions
        ],
        medium: [
            {
                question: "Which film won the Academy Award for Best Picture in 2020?",
                options: ["1917", "Parasite", "Joker", "Once Upon a Time in Hollywood"],
                correct: 1,
                points: 200
            },
            // Add more medium movie questions
        ],
        hard: [
            {
                question: "Who directed the 1941 film 'Citizen Kane'?",
                options: ["Alfred Hitchcock", "Orson Welles", "John Ford", "Frank Capra"],
                correct: 1,
                points: 300
            },
            // Add more hard movie questions
        ]
    },
    "Sports": {
        easy: [
            {
                question: "In which sport would you perform a slam dunk?",
                options: ["Football", "Basketball", "Soccer", "Tennis"],
                correct: 1,
                points: 100
            },
            // Add more easy sports questions
        ],
        medium: [
            {
                question: "How many players are on a standard soccer team during a match?",
                options: ["9", "10", "11", "12"],
                correct: 2,
                points: 200
            },
            // Add more medium sports questions
        ],
        hard: [
            {
                question: "Which country won the first FIFA World Cup in 1930?",
                options: ["Brazil", "Argentina", "Uruguay", "Italy"],
                correct: 2,
                points: 300
            },
            // Add more hard sports questions
        ]
    }
};

// Game configuration
const gameConfig = {
    easy: {
        timePerQuestion: 20,
        pointMultiplier: 1
    },
    medium: {
        timePerQuestion: 15,
        pointMultiplier: 2
    },
    hard: {
        timePerQuestion: 10,
        pointMultiplier: 3
    }
};

let currentGame = {
    category: null,
    difficulty: null,
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    timer: null,
    timeLeft: 0
};

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame(category, difficulty) {
    currentGame.category = category;
    currentGame.difficulty = difficulty;
    currentGame.score = 0;
    currentGame.currentQuestionIndex = 0;
    
    // Get questions for selected category and difficulty
    const allQuestions = triviaData[category][difficulty];
    currentGame.questions = shuffleArray([...allQuestions]).slice(0, 10);
    
    // Set up timer
    currentGame.timeLeft = gameConfig[difficulty].timePerQuestion * 10;
    updateTimer();
    showQuestion();
}

function showQuestion() {
    if (currentGame.currentQuestionIndex >= currentGame.questions.length) {
        endGame();
        return;
    }

    const question = currentGame.questions[currentGame.currentQuestionIndex];
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(button);
    });

    updateProgress();
}

function checkAnswer(selectedIndex) {
    const question = currentGame.questions[currentGame.currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-btn');
    
    buttons.forEach(button => button.disabled = true);
    
    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        currentGame.score += question.points * gameConfig[currentGame.difficulty].pointMultiplier;
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[question.correct].classList.add('correct');
    }

    setTimeout(() => {
        currentGame.currentQuestionIndex++;
        showQuestion();
    }, 1500);
}

function updateTimer() {
    const timerElement = document.getElementById('timer');
    const minutes = Math.floor(currentGame.timeLeft / 60);
    const seconds = currentGame.timeLeft % 60;
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    if (currentGame.timeLeft > 0) {
        currentGame.timeLeft--;
        setTimeout(updateTimer, 1000);
    } else {
        endGame();
    }
}

function updateProgress() {
    const progressElement = document.getElementById('progress');
    progressElement.textContent = `Question ${currentGame.currentQuestionIndex + 1}/10`;
    
    document.getElementById('score').textContent = `Score: ${currentGame.score}`;
}

function endGame() {
    const gameContainer = document.getElementById('game-container');
    gameContainer.innerHTML = `
        <div class="end-game">
            <h2>Game Over!</h2>
            <p>Final Score: ${currentGame.score}</p>
            <p>Category: ${currentGame.category}</p>
            <p>Difficulty: ${currentGame.difficulty}</p>
            <button onclick="showCategorySelection()">Play Again</button>
        </div>
    `;
}

function showCategorySelection() {
    const gameContainer = document.getElementById('game-container');
    gameContainer.innerHTML = `
        <div class="category-selection">
            <h2>Select a Category</h2>
            <div class="category-grid">
                ${Object.keys(triviaData).map(category => `
                    <button onclick="showDifficultySelection('${category}')" class="category-btn">
                        ${category}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function showDifficultySelection(category) {
    const gameContainer = document.getElementById('game-container');
    gameContainer.innerHTML = `
        <div class="difficulty-selection">
            <h2>Select Difficulty for ${category}</h2>
            <div class="difficulty-grid">
                <button onclick="startGame('${category}', 'easy')" class="difficulty-btn easy">Easy</button>
                <button onclick="startGame('${category}', 'medium')" class="difficulty-btn medium">Medium</button>
                <button onclick="startGame('${category}', 'hard')" class="difficulty-btn hard">Hard</button>
            </div>
        </div>
    `;
}