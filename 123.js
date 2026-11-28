const quizData = [
    {
        question: "1+1",
        options: [1,2,3,4,5],
        answer: 2
    },   
    {
        question: "1+2",
        options: [1,2,3,4,5],
        answer: 3
    },   
    {
        question: "1+3",
        options: [1,2,3,4,5],
        answer: 4
    },  
    {
        question: "1+4",
        options: [1,2,3,4,5],
        answer: 5
    }
];

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');    
const resultEl = document.getElementById('result');    

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = '';
    resultEl.textContent = '';
    nextBtn.disabled = true;

    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        optionDiv.textContent = option;
        optionDiv.dataset.index = index;
        optionDiv.addEventListener('click', selectOption);
        optionsEl.appendChild(optionDiv);
    });
}

function selectOption(e) {
    const selectedOption = e.target;
    const selectedIndex = Number(selectedOption.dataset.index);
    const correctIndex = quizData[currentQuestionIndex].options.indexOf(quizData[currentQuestionIndex].answer);

    document.querySelectorAll('.option').forEach(opt => opt.classList.add('disabled'));

    if (selectedIndex === correctIndex) {
        selectedOption.classList.add('correct');
        score++;
    } else {
        selectedOption.classList.add('wrong');
        document.querySelector(`.option[data-index="${correctIndex}"]`).classList.add('correct');
    }

    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionEl.textContent = 'Тестирование завершено';
    optionsEl.innerHTML = '';
    nextBtn.style.display = 'none';
    resultEl.textContent = `Результат: ${score} из ${quizData.length}`;
}

nextBtn.addEventListener('click', nextQuestion);
loadQuestion();