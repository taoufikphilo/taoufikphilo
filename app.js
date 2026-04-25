const roleButtons = document.querySelectorAll('[data-role]');
const studentView = document.getElementById('student-view');
const teacherView = document.getElementById('teacher-view');
const langToggle = document.getElementById('lang-toggle');
const appTitle = document.getElementById('app-title');
const appSubtitle = document.getElementById('app-subtitle');

const chapterTitle = document.getElementById('chapter-title');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers');
const progressBar = document.getElementById('exercise-progress');
const validateButton = document.getElementById('validate');
const nextQuestionButton = document.getElementById('next-question');
const feedback = document.getElementById('feedback');
const teacherFeedback = document.getElementById('teacher-feedback');

const chapters = {
  Geometrie: [
    {
      question: "La somme des angles d'un triangle est :",
      choices: ['90°', '180°', '270°', '360°'],
      correctIndex: 1,
      explanation: 'Dans tout triangle, la somme des trois angles vaut 180°.'
    },
    {
      question: 'Un angle droit mesure :',
      choices: ['45°', '60°', '90°', '120°'],
      correctIndex: 2,
      explanation: 'Par définition, un angle droit est égal à 90°.'
    },
    {
      question: 'Dans un triangle équilatéral, chaque angle mesure :',
      choices: ['30°', '45°', '60°', '90°'],
      correctIndex: 2,
      explanation: 'Un triangle équilatéral a 3 angles égaux: 180° ÷ 3 = 60°.'
    }
  ],
  Algebre: [
    {
      question: 'Résoudre 3x + 2 = 11',
      choices: ['x = 1', 'x = 2', 'x = 3', 'x = 4'],
      correctIndex: 2,
      explanation: '3x = 9 puis x = 3.'
    },
    {
      question: '2a + 5a = ?',
      choices: ['7a', '10a', 'a²', '12a'],
      correctIndex: 0,
      explanation: 'On additionne les coefficients: 2 + 5 = 7.'
    }
  ],
  Fractions: [
    {
      question: '1/2 + 1/4 = ?',
      choices: ['2/6', '3/4', '1/8', '1'],
      correctIndex: 1,
      explanation: '1/2 = 2/4, donc 2/4 + 1/4 = 3/4.'
    },
    {
      question: '3/5 de 20 = ?',
      choices: ['12', '15', '8', '10'],
      correctIndex: 0,
      explanation: '(3 × 20) / 5 = 12.'
    }
  ],
  Trigonometrie: [
    {
      question: 'Dans un triangle rectangle, sin(θ) =',
      choices: ['adjacent/hypoténuse', 'opposé/hypoténuse', 'opposé/adjacent', '1/θ'],
      correctIndex: 1,
      explanation: 'Le sinus = côté opposé ÷ hypoténuse.'
    },
    {
      question: 'cos(θ) =',
      choices: ['adjacent/hypoténuse', 'opposé/hypoténuse', 'hypoténuse/opposé', 'θ/90'],
      correctIndex: 0,
      explanation: 'Le cosinus = côté adjacent ÷ hypoténuse.'
    }
  ]
};

let activeChapter = 'Geometrie';
let questionIndex = 0;
let selectedAnswerIndex = null;
let validated = false;

const chapterNames = {
  Geometrie: 'Géométrie',
  Algebre: 'Algèbre',
  Fractions: 'Fractions',
  Trigonometrie: 'Trigonométrie'
};

function renderQuestion() {
  const list = chapters[activeChapter];
  const current = list[questionIndex];
  questionText.textContent = current.question;
  chapterTitle.textContent = `Chapitre : ${chapterNames[activeChapter]} · Question ${questionIndex + 1}/${list.length}`;
  progressBar.style.width = `${((questionIndex + 1) / list.length) * 100}%`;

  answersContainer.innerHTML = '';
  current.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.textContent = choice;
    btn.type = 'button';
    btn.dataset.index = String(index);
    btn.addEventListener('click', () => {
      if (validated) return;
      selectedAnswerIndex = index;
      [...answersContainer.querySelectorAll('button')].forEach((item) => {
        item.classList.remove('selected');
      });
      btn.classList.add('selected');
    });
    answersContainer.appendChild(btn);
  });

  feedback.textContent = 'Sélectionne une réponse puis valide.';
  selectedAnswerIndex = null;
  validated = false;
}

function validateAnswer() {
  if (selectedAnswerIndex === null) {
    feedback.textContent = 'Veuillez sélectionner une réponse.';
    return;
  }

  const current = chapters[activeChapter][questionIndex];
  const answerButtons = [...answersContainer.querySelectorAll('button')];

  answerButtons.forEach((btn, index) => {
    btn.classList.remove('wrong', 'correct');
    if (index === current.correctIndex) btn.classList.add('correct');
    if (index === selectedAnswerIndex && index !== current.correctIndex) btn.classList.add('wrong');
  });

  validated = true;
  const good = selectedAnswerIndex === current.correctIndex;
  feedback.textContent = good
    ? `✅ Correct ! ${current.explanation}`
    : `❌ Incorrect. ${current.explanation}`;
}

function nextQuestion() {
  const list = chapters[activeChapter];
  questionIndex = questionIndex + 1 >= list.length ? 0 : questionIndex + 1;
  renderQuestion();
}

function setChapter(chapterKey) {
  activeChapter = chapterKey;
  questionIndex = 0;
  renderQuestion();
}

roleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    roleButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const role = button.dataset.role;
    const isTeacher = role === 'teacher';
    teacherView.hidden = !isTeacher;
    studentView.hidden = isTeacher;
  });
});

const chapterButtons = document.querySelectorAll('#chapter-list .chapter');
chapterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setChapter(button.dataset.chapter);
    activateStudentTab('exercise');
  });
});

function activateStudentTab(tab) {
  const map = {
    dashboard: 'screen-dashboard',
    exercise: 'screen-exercise',
    progress: 'screen-progress'
  };
  Object.values(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('hidden-screen', 'true');
  });

  const selected = map[tab];
  if (selected) {
    document.getElementById(selected).removeAttribute('hidden-screen');
    feedback.textContent = tab === 'settings'
      ? 'Réglages à implémenter (bientôt).'
      : feedback.textContent;
  }

  document.querySelectorAll('#bottom-nav a').forEach((item) => {
    item.classList.toggle('active', item.dataset.tab === tab);
  });
}

document.querySelectorAll('#bottom-nav a').forEach((tabLink) => {
  tabLink.addEventListener('click', () => {
    const tab = tabLink.dataset.tab;
    if (tab === 'settings') {
      feedback.textContent = '⚙️ Écran Réglages prévu dans la prochaine version.';
      return;
    }
    activateStudentTab(tab);
  });
});

validateButton.addEventListener('click', validateAnswer);
nextQuestionButton.addEventListener('click', nextQuestion);

document.querySelectorAll('.teacher-action').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const messages = {
      pdf: '📄 Rapport PDF généré (simulation).',
      csv: '📊 Export CSV prêt (simulation).',
      suggestions: '💡 Suggestions pédagogiques générées pour les chapitres faibles.'
    };
    teacherFeedback.textContent = messages[action] || 'Action non reconnue.';
  });
});

let inArabic = false;
langToggle.addEventListener('click', () => {
  inArabic = !inArabic;
  document.documentElement.lang = inArabic ? 'ar' : 'fr';
  document.documentElement.dir = inArabic ? 'rtl' : 'ltr';

  if (inArabic) {
    appTitle.textContent = 'ماث كوليج';
    appSubtitle.textContent = 'نموذج أولي مبني على المواصفات 1.1';
    langToggle.textContent = 'AR / FR';
  } else {
    appTitle.textContent = 'MathCollège';
    appSubtitle.textContent = 'Prototype basé sur les specs UI/UX v1.1';
    langToggle.textContent = 'FR / AR';
  }
});

activateStudentTab('dashboard');
renderQuestion();
