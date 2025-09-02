let selectedCategoryIcon = document.getElementById('selected-category-icon');
let selectedCategoryLabel = document.getElementById('selected-category-label');
const questionCounter = document.getElementById('question-counter');
const toggleSiwtch = document.querySelector('.toggle-switch');
const main = document.getElementsByTagName('main');
const startScreen = document.getElementById('start-screen');
const mainQuizContainer = document.getElementById('main-quiz-container');
const categoryItems = document.querySelectorAll('#start-screen li'); // NodeList со ли елементите во #main-screen
const answerButtons = document.querySelectorAll('.answer-btn');
const toggleIcons = document.querySelectorAll('.toggle-icon');
console.log(toggleIcons);

const questionTitle = mainQuizContainer.querySelector('h2');
const questionNumber = mainQuizContainer.querySelector('p');
const submitAnswerBtn = document.getElementById('submit-answer-btn');
const body = document.body;
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const copyright = document.getElementById('copyright');

let data = [];
let chosenCategory;
let currentCategoryObj;
let currentQuestionObj; // цел објект на тековното прашањето од категоријата, со question, options и answer
let currentQuestionIndex = 0; // индекс на тековно прашање
let correctAnswersCount = 0;

// проверка која тема ја има во локал сториџ, и спрема тоа инфо да се сетираат боите
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  toggleIcons.forEach((toggleIcon) => {
    toggleIcon.classList.toggle('text-white');
  });

  toggleSiwtch.classList.toggle('on');
  body.classList.toggle('bg-gray-900');
  title.classList.toggle('text-white');
  subtitle.classList.toggle('text-gray-400');
  copyright.classList.toggle('text-gray-400');

  categoryItems.forEach((categoryItem) => {
    const divChild = categoryItem.querySelector('div');
    const pChild = categoryItem.querySelector('p');
    // console.log(categoryItems);

    categoryItem.classList.toggle('bg-white');
    categoryItem.classList.toggle('bg-gray-600');

    divChild.classList.toggle('text-white');
    pChild.classList.toggle('text-gray-300');
  });

  selectedCategoryLabel.classList.toggle('text-white');
  questionCounter.classList.toggle('text-gray-400');
  questionTitle.classList.toggle('text-white');

  answerButtons.forEach((answerButton) => {
    const p = answerButton.querySelector('p');

    answerButton.classList.toggle('bg-white');
    answerButton.classList.toggle('bg-gray-600');
    p.classList.toggle('text-white');
  });
}

toggleSiwtch.addEventListener('click', () => {
  toggleIcons.forEach((toggleIcon) => {
    toggleIcon.classList.toggle('text-white');
  });

  toggleSiwtch.classList.toggle('on');
  body.classList.toggle('bg-gray-900');
  title.classList.toggle('text-white');
  subtitle.classList.toggle('text-gray-400');
  copyright.classList.toggle('text-gray-400');

  categoryItems.forEach((categoryItem) => {
    const divChild = categoryItem.querySelector('div');
    const pChild = categoryItem.querySelector('p');
    // console.log(categoryItems);

    categoryItem.classList.toggle('bg-white');
    categoryItem.classList.toggle('bg-gray-600');

    divChild.classList.toggle('text-white');
    pChild.classList.toggle('text-gray-300');
  });

  selectedCategoryLabel.classList.toggle('text-white');
  questionCounter.classList.toggle('text-gray-400');
  questionTitle.classList.toggle('text-white');

  answerButtons.forEach((answerButton) => {
    const p = answerButton.querySelector('p');

    answerButton.classList.toggle('bg-white');
    answerButton.classList.toggle('bg-gray-600');
    p.classList.toggle('text-white');
  });

  const isDark = body.classList.contains('bg-gray-900');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  console.log(isDark ? 'Dark mode is ON' : 'Dark mode is OFF');  
});

fetch('data.json')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then((jsonData) => {
    data = jsonData;
    // console.log(data);
  })
  .catch((error) => console.error(error));

// Динамично менување на бојата на кликнатиот спан
answerButtons.forEach((answerButton) => {
  answerButton.addEventListener('click', () => {
    // првин ресетирај ги боите на сите спанови
    answerButtons.forEach((btn) => {
      const span = btn.querySelector('span');
      span.style.color = 'hsl(210, 10%, 40%)';
      span.style.backgroundColor = 'hsl(210, 10%, 92%)';
    });

    // потоа замени ги боите на кликнатиот спан
    const span = answerButton.querySelector('span');
    span.style.color = '#fff';
    span.style.backgroundColor = 'hsl(207, 90%, 61%)';
  });
});

// Криење на #start-screen и прикажување на #main-quiz-container
categoryItems.forEach((categoryItem, index) => {
  categoryItem.addEventListener('click', () => {
    chosenCategory = data.quiz[index]; // index е фактички наместо да напишам број, ставам аргумент кој што е број, значи категорија со индекс 0 (или првата категорија) ќе си дојде на позиција 1
    console.log('Избрана категорја:', chosenCategory);

    currentCategoryObj = data.quiz[index];
    currentQuestionObj = chosenCategory.questions[0];

    selectedCategoryIcon.classList.remove('hidden');
    selectedCategoryIcon.textContent = currentCategoryObj.icon;
    selectedCategoryLabel.classList.remove('hidden');
    selectedCategoryLabel.textContent = currentCategoryObj.category;
    questionTitle.textContent = chosenCategory.questions[0].question;

    const answerOptions = currentQuestionObj.options;
    answerButtons.forEach((answerButton, index) => {
      const p = answerButton.querySelector('p');
      p.textContent = answerOptions[index];
    });

    startScreen.classList.add('hidden');

    mainQuizContainer.classList.remove('hidden');
    mainQuizContainer.classList.add('lg:flex');
  });
});

let selectedAnswer = null;
let submittedAnswer = false; // овој флаг го пишуваме во рут, бидејќи ќе го користат две функции

answerButtons.forEach((answerButton) => {
  answerButton.addEventListener('click', () => {
    selectedAnswer = answerButton.querySelector('p').textContent;
    console.log(`Избрано: ${selectedAnswer}`);
  });
});

// проверка на одговорот
function checkAnswer() {
  if (!selectedAnswer) {
    alert('Избери одговор!');
    return false;
  }

  const correctAnswer = currentQuestionObj.answer;

  if (selectedAnswer === correctAnswer) {
    correctAnswersCount++;
    // console.log(`Точни одговори досега: ${correctAnswersCount}`)
  }

  answerButtons.forEach((answerButton) => {
    const span = answerButton.querySelector('span');
    const answerText = answerButton.querySelector('p').textContent;

    if (answerText === correctAnswer) {
      span.style.color = 'white';
      span.style.backgroundColor = 'green';
      answerButton.style.border = '2px solid green';

      const checkMark = document.createElement('span');
      checkMark.textContent = '✔';
      checkMark.style.color = 'green';
      checkMark.classList.add('ml-3', 'check-mark');
      answerButton.appendChild(checkMark);
    }

    if (answerText === selectedAnswer && selectedAnswer !== correctAnswer) {
      span.style.color = 'white';
      span.style.backgroundColor = 'red';
      answerButton.style.border = '2px solid red';

      const crossMark = document.createElement('span');
      crossMark.textContent = '❌';
      crossMark.style.color = 'red';
      crossMark.classList.add('ml-3', 'cross-mark');
      answerButton.appendChild(crossMark);
    }
  });

  if (selectedAnswer === correctAnswer) {
    console.log('Точен одговор!');
  } else {
    console.log(`Погрешен одговор! Точен е: ${correctAnswer}`);
  }

  submittedAnswer = true;

  return true;
}

// преминување на наредно прашање
function loadNextQuestion() {
  // ресетирање на стиловите - боите на buttons одговорите
  answerButtons.forEach((answerButton) => {
    const span = answerButton.querySelector('span');
    span.style.color = 'hsl(210,10%,40%';
    span.style.backgroundColor = 'hsl(210,10%,92%';
    answerButton.style.border = 'none';

    const checkMark = answerButton.querySelector('.check-mark');
    if (checkMark) answerButton.removeChild(checkMark);

    const crossMark = answerButton.querySelector('.cross-mark');
    if (crossMark) answerButton.removeChild(crossMark);
  });

  currentQuestionIndex++; // оди на следното прашање

  if (currentQuestionIndex >= chosenCategory.questions.length) {
    console.log('Квизот е завршен!');
    alert(`Точни одговори: ${correctAnswersCount}`);

    submitAnswerBtn.textContent = 'Почни одново';

    return;
  }

  currentQuestionObj = chosenCategory.questions[currentQuestionIndex];
  questionTitle.textContent = currentQuestionObj.question;

  const answerOptions = currentQuestionObj.options;
  answerButtons.forEach((answerButton, index) => {
    const p = answerButton.querySelector('p');
    p.textContent = answerOptions[index];
  });

  submittedAnswer = false;

  questionCounter.textContent = `Прашање ${currentQuestionIndex + 1} од 10`;
  submitAnswerBtn.textContent = 'Потврди одговор';
}

submitAnswerBtn.addEventListener('click', () => {
  if (submitAnswerBtn.textContent === 'Почни одново') {
    restartQuiz();
    return;
  }

  if (!selectedAnswer && currentQuestionIndex <= 8) {
    alert('Избери одговор!');
    return;
  }

  if (!submittedAnswer) {
    // прв клик - проверка на одговор
    checkAnswer();
    submittedAnswer = true;

    if (currentQuestionIndex === 9) {
      submitAnswerBtn.textContent = 'Погледни ги резултатите';
    } else {
      submitAnswerBtn.textContent = 'Следно прашање';
    }
  } else {
    loadNextQuestion();
    selectedAnswer = null;
    submittedAnswer = false;
  }
});

function restartQuiz() {
  currentQuestionIndex = 0;
  correctAnswersCount = 0;
  selectedAnswer = null;
  submittedAnswer = false;

  startScreen.classList.remove('hidden');
  mainQuizContainer.classList.add('hidden');

  submitAnswerBtn.textContent = 'Потврди одговор';
}