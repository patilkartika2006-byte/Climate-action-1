
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// CARBON FOOTPRINT CALCULATOR
const carbonForm = document.getElementById("carbonForm");

carbonForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const electricity = Number(document.getElementById("electricity").value);
    const travel = Number(document.getElementById("travel").value);
    const waste = Number(document.getElementById("waste").value);

    if (
        !Number.isFinite(electricity) ||
        !Number.isFinite(travel) ||
        !Number.isFinite(waste) ||
        electricity < 0 || travel < 0 || waste < 0
    ) {
        return;
    }

    // Illustrative emission factors, not an official audit
    const electricityEmission = electricity * 0.70;
    const travelEmission = travel * 0.20;
    const wasteEmission = waste * 0.50;

    const total = electricityEmission +
                  travelEmission + wasteEmission;

    document.getElementById("carbonResult").innerHTML =
        `<h3>Your Estimated Monthly Footprint</h3>
         <h2>${total.toFixed(2)} kg CO₂e</h2>
         <p>Electricity: ${electricityEmission.toFixed(2)} kg</p>
         <p>Car travel: ${travelEmission.toFixed(2)} kg</p>
         <p>Household waste: ${wasteEmission.toFixed(2)} kg</p>
         <p>Try saving electricity, using public transport
         and reducing waste!</p>
         <small>Educational estimate based on simplified
         assumptions, not a complete carbon audit.</small>`;
});


// CLIMATE AWARENESS QUIZ
const questions = [
    {
        question: "1. What is the main cause of global warming?",
        options: [
            "Greenhouse gas emissions",
            "Moonlight",
            "Ocean waves",
            "Rain"
        ],
        answer: 0
    },
    {
        question: "2. Which gas contributes most to human-caused global warming?",
        options: [
            "Oxygen",
            "Carbon dioxide",
            "Helium",
            "Hydrogen"
        ],
        answer: 1
    },
    {
        question: "3. Which energy source is renewable?",
        options: [
            "Coal",
            "Petrol",
            "Solar energy",
            "Diesel"
        ],
        answer: 2
    },
    {
        question: "4. Which action helps reduce plastic pollution?",
        options: [
            "Using single-use plastic",
            "Burning plastic",
            "Throwing plastic in rivers",
            "Using reusable bags"
        ],
        answer: 3
    },
    {
        question: "5. What do trees absorb from the atmosphere?",
        options: [
            "Carbon dioxide",
            "Plastic",
            "Dust only",
            "Petrol"
        ],
        answer: 0
    },
    {
        question: "6. What does recycling help reduce?",
        options: [
            "Rainfall",
            "Waste",
            "Sunlight",
            "Oxygen"
        ],
        answer: 1
    },
    {
        question: "7. Which is an eco-friendly transport option?",
        options: [
            "Private car for every trip",
            "Burning fuel unnecessarily",
            "Cycling",
            "Using more petrol"
        ],
        answer: 2
    },
    {
        question: "8. What is climate change?",
        options: [
            "A daily weather change",
            "A change in the colour of water",
            "A change in the seasons only",
            "Long-term changes in climate patterns"
        ],
        answer: 3
    },
    {
        question: "9. Which is a way to save electricity?",
        options: [
            "Switching off unused lights",
            "Keeping lights on all day",
            "Wasting power",
            "Leaving devices running"
        ],
        answer: 0
    },
    {
        question: "10. Which UN Sustainable Development Goal focuses on climate action?",
        options: [
            "SDG 2",
            "SDG 13",
            "SDG 5",
            "SDG 10"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const progressElement = document.getElementById("quizProgress");
const feedbackElement = document.getElementById("quizFeedback");
const nextBtn = document.getElementById("nextBtn");
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    nextBtn.disabled = true;
    nextBtn.textContent =
        currentQuestion === questions.length - 1
        ? "Show My Score"
        : "Next Question";

    q.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option-btn";
        button.type = "button";

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;
    const buttons = optionsElement.querySelectorAll("button");

    buttons.forEach(function(button, index) {
        button.disabled = true;

        if (index === correct) {
            button.classList.add("correct");
        }

        if (index === selected && selected !== correct) {
            button.classList.add("wrong");
        }
    });

    if (selected === correct) {
        score++;
        feedbackElement.textContent = "Correct answer! 🎉";
    } else {
        feedbackElement.textContent = "Incorrect! The correct answer is: " +
            questions[currentQuestion].options[correct];
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", function() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizContent.style.display = "none";

    quizResult.innerHTML = `
        <h2>🎉 Quiz Completed!</h2>
        <h1>${score} / ${questions.length}</h1>
        <p>You answered ${score} questions correctly.</p>
        <button class="btn" id="restartQuiz">Try Again</button>
    `;

    document.getElementById("restartQuiz").addEventListener("click", function() {
        currentQuestion = 0;
        score = 0;
        quizContent.style.display = "block";
        quizResult.innerHTML = "";
        showQuestion();
    });
}

showQuestion();


// VOLUNTEER REGISTRATION FORM
const volunteerForm = document.getElementById("volunteerForm");

volunteerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!volunteerForm.reportValidity()) return;

    const volunteerName = document.getElementById("name").value.trim();

    document.getElementById("volunteerMessage").textContent =
        `Thank you, ${volunteerName}! Your demo registration was successful.`;

    volunteerForm.reset();
});


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    document.getElementById("contactMessage").textContent =
        "Thank you! Your demo message has been submitted successfully.";

    contactForm.reset();
});
