// ==========================================
// ❤️ HOW WELL DO YOU KNOW ME?
// ==========================================

const questions = [

    {
        question: "Which sweet would you pick? 🍫",
        emoji: "🍫",
        options: ["Chocolate 🍫", "Ice cream 🍦", "Cake 🍰", "Cookies 🍪"],
        answer: 0
    },

    {
        question: "It's late at night and you're hungry. What are you most likely to want? 🌙",
        emoji: "🌙",
        options: ["Pizza 🍕", "Biryani 🍛", "Noodles 🍜", "Burger 🍔"],
        answer: 1
    },

    {
        question: "Which drink would you pick? 🥛",
        emoji: "🥛",
        options: ["Tea ☕", "Milk 🥛", "Juice 🧃", "Soft drink 🥤"],
        answer: 1
    },

    {
        question: "Your perfect weekend sounds more like… 👥",
        emoji: "👥",
        options: [
            "Staying home 🏠",
            "Meeting friends 🫂",
            "Watching movies 🎬",
            "Going somewhere alone 🚶"
        ],
        answer: 1
    },

    {
        question: "Someone gives you a free trip. Where are you going? 🏖️",
        emoji: "✈️",
        options: [
            "Beach 🏖️",
            "Mountains 🏔️",
            "City 🌆",
            "Village 🌾"
        ],
        answer: 0
    },

    {
        question: "Which weather makes you happiest? 🌧️",
        emoji: "🌧️",
        options: [
            "Sunny ☀️",
            "Cloudy ☁️",
            "Rainy 🌧️",
            "Cold ❄️"
        ],
        answer: 2
    },

    {
        question: "You have a completely free evening. What are you choosing? 🎬",
        emoji: "🎬",
        options: [
            "Movie 🎬",
            "Gaming 🎮",
            "YouTube ▶️",
            "Going out 🚶"
        ],
        answer: 0
    },

    {
        question: "Pick your ideal food when you're really hungry. 🍽️",
        emoji: "🍛",
        options: [
            "Biryani 🍛",
            "Pizza 🍕",
            "Burger 🍔",
            "Fried rice 🍚"
        ],
        answer: 0
    },

    {
        question: "Which dessert would you pick after dinner? 🍰",
        emoji: "🍰",
        options: [
            "Ice cream 🍦",
            "Cake 🍰",
            "Gulab jamun 🍯",
            "Chocolate 🍫"
        ],
        answer: 1
    },

    {
        question: "You're suddenly given a completely free day. What happens first? 😴",
        emoji: "😴",
        options: [
            "Sleep 😴",
            "Go out 🚶",
            "Watch movies 🎬",
            "Meet friends 🫂"
        ],
        answer: 0
    },

    {
        question: "Someone wants to surprise you. Which would you actually want? 🎁",
        emoji: "🎁",
        options: [
            "Useful gift 🎁",
            "Surprise gift 🎀",
            "Money 💰",
            "Food 🍕"
        ],
        answer: 1
    },

    {
        question: "You have to choose one colour to wear more often. 👕",
        emoji: "👕",
        options: [
            "Black 🖤",
            "White 🤍",
            "Blue 💙",
            "Grey 🩶"
        ],
        answer: 2
    },

    {
        question: "What's more your style? 😎",
        emoji: "😎",
        options: [
            "Simple ✨",
            "Casual 👕",
            "Formal 👔",
            "Trendy 🔥"
        ],
        answer: 0
    },

    {
        question: "After a long tiring day, what's your first choice? 😴",
        emoji: "😴",
        options: [
            "Sleep 🛌",
            "Go outside 🚶",
            "Talk to someone 💬",
            "Watch something 📺"
        ],
        answer: 0
    },

    {
        question: "Imagine we have an entire evening together. What would you prefer? ❤️",
        emoji: "❤️",
        options: [
            "Go somewhere 🚗",
            "Eat together 🍽️",
            "Watch a movie 🎬",
            "Just sit and talk 🫶"
        ],
        answer: 3
    },

    {
        question: "In a relationship, what matters most to you? ❤️",
        emoji: "💞",
        options: [
            "Gifts 🎁",
            "Words 💬",
            "Time together ⏰",
            "Surprises 🎀"
        ],
        answer: 2
    },

    {
        question: "You're stressed and don't feel like talking. What would you probably want?",
        emoji: "🌙",
        options: [
            "Someone to keep talking 🗣️",
            "Be alone 🧘",
            "Go outside 🚶",
            "Watch a movie 🎬"
        ],
        answer: 1
    },

    {
        question: "If someone gave you ₹1 lakh OR one unforgettable day, what would you choose? 👀",
        emoji: "💭",
        options: [
            "₹1 lakh 💰",
            "An unforgettable day ❤️",
            "A big gift 🎁",
            "A holiday ✈️"
        ],
        answer: 1
    },

    {
        question: "Which sounds better to you? 🎬",
        emoji: "🌙",
        options: [
            "Night drive 🚗",
            "Long conversation 💬",
            "Movie together 🎬",
            "Shopping 🛍️"
        ],
        answer: 2
    },

    {
        question: "What kind of person do you value most? 🫶",
        emoji: "🫶",
        options: [
            "Funny 😂",
            "Caring and understanding ❤️",
            "Adventurous 🌎",
            "Talkative 🗣️"
        ],
        answer: 1
    },

    {
        question: "If you could choose one surprise from me, what would you want? ❤️",
        emoji: "💌",
        options: [
            "A gift 🎁",
            "A long message 💌",
            "A call 📞",
            "A photo 📸"
        ],
        answer: 2
    },

    {
        question: "When you have nothing to do, what are you most likely to open first? 📱",
        emoji: "📱",
        options: [
            "Instagram 📸",
            "Facebook 💙",
            "YouTube ▶️",
            "WhatsApp 💬"
        ],
        answer: 1
    },

    {
        question: "Which would you choose for a perfect evening? 🌙",
        emoji: "🎬",
        options: [
            "Good food 🍽️",
            "Going outside 🚶",
            "Watching a movie 🎬",
            "Long conversation 💬"
        ],
        answer: 2
    },

    {
        question: "What is your biggest dream? ❤️",
        emoji: "💍",
        options: [
            "Travelling the world ✈️",
            "Building a successful career 💼",
            "Having a happy family 🏡",
            "Marrying me 💍❤️"
        ],
        answer: 3
    },

    {
        question: "If you could escape somewhere tomorrow, where would you choose? 🌿",
        emoji: "🌿",
        options: [
            "Beach 🏖️",
            "Mountain 🏔️",
            "New city 🌆",
            "Peaceful nature place 🌿"
        ],
        answer: 3
    }

];


// ==========================================
// GAME VARIABLES
// ==========================================

let currentQuestion = 0;
let score = 0;


// ==========================================
// HTML ELEMENTS
// ==========================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const finalScreen = document.getElementById("final-screen");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

const questionEmoji = document.getElementById("question-emoji");
const questionText = document.getElementById("question");

const guessBox = document.getElementById("guess-box");
const optionsContainer = document.getElementById("options");

const resultBox = document.getElementById("result");
const nextButton = document.getElementById("next-button");

const finalScore = document.getElementById("final-score");
const scoreMessage = document.getElementById("score-message");


// ==========================================
// START GAME
// ==========================================

function startGame() {

    currentQuestion = 0;
    score = 0;

    scoreDisplay.textContent = "❤️ 0";

    startScreen.classList.remove("active");
    finalScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}


// ==========================================
// SHOW QUESTION
// ==========================================

function showQuestion() {

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/25`;

    questionEmoji.textContent = q.emoji;

    questionText.textContent = q.question;

    // REMOVE ANY CLUE
    guessBox.style.display = "none";

    optionsContainer.innerHTML = "";

    resultBox.classList.add("hidden");
    nextButton.classList.add("hidden");

    resultBox.className = "result hidden";


    // Progress bar

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = progress + "%";


    // Create answer options

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        button.textContent = option;

        button.onclick = function () {
            selectAnswer(index);
        };

        optionsContainer.appendChild(button);
    });
}


// ==========================================
// SELECT ANSWER
// ==========================================

function selectAnswer(selectedIndex) {

    const q = questions[currentQuestion];

    const optionButtons =
        document.querySelectorAll(".option");


    // Stop multiple clicks

    optionButtons.forEach(button => {
        button.disabled = true;
    });


    // ======================================
    // CORRECT
    // ======================================

    if (selectedIndex === q.answer) {

        score++;

        // Only selected option becomes green

        optionButtons[selectedIndex]
            .classList.add("correct");


        resultBox.innerHTML = `
            <strong>🎉 I KNEW IT! 😭❤️</strong>
            <br><br>
            You chose: <b>${q.options[selectedIndex]}</b>
            <br>
            <b>My answer: ${q.options[q.answer]}</b>
        `;

        resultBox.className =
            "result correct-result";
    }


    // ======================================
    // WRONG
    // ======================================

    else {

        // Only the option HE selected becomes red

        optionButtons[selectedIndex]
            .classList.add("wrong");


        // Correct answer is NOT highlighted.
        // It is revealed only in the result message.

        resultBox.innerHTML = `
            <strong>😂 Aiyo! I guessed wrong!</strong>
            <br><br>
            You chose: <b>${q.options[selectedIndex]}</b>
            <br>
            <b>My answer: ${q.options[q.answer]}</b>
        `;

        resultBox.className =
            "result wrong-result";
    }


    // Update score

    scoreDisplay.textContent =
        `❤️ ${score}`;


    // Show result

    resultBox.classList.remove("hidden");


    // Show next button

    nextButton.classList.remove("hidden");


    // Last question

    if (currentQuestion === questions.length - 1) {

        nextButton.textContent =
            "SEE MY FINAL SCORE 🎉";

    } else {

        nextButton.textContent =
            "NEXT →";
    }
}


// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showFinalScreen();
    }
}


// ==========================================
// FINAL SCREEN
// ==========================================

function showFinalScreen() {

    quizScreen.classList.remove("active");

    finalScreen.classList.add("active");

    finalScore.textContent =
        `${score}/${questions.length}`;


    if (score === 25) {

        scoreMessage.textContent =
            "😭❤️ PERFECT! You know me WAY too well!";

    }

    else if (score >= 21) {

        scoreMessage.textContent =
            "🥹❤️ WOW! You really know me!";

    }

    else if (score >= 16) {

        scoreMessage.textContent =
            "❤️ Not bad! You know me pretty well!";

    }

    else if (score >= 10) {

        scoreMessage.textContent =
            "😂 Okayyy… we still have some things to learn about each other!";

    }

    else {

        scoreMessage.textContent =
            "😂 Aiyo! We definitely need to spend more time together! ❤️";
    }
}