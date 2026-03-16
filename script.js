const lessonsData = [
    {
        title: "Урок 1: Знайомство",
        image: "1.jpg",
        description: "Основи привітання та розповіді про себе. (Відео + Текст)"
    },
    {
        title: "Урок 2: В ресторані",
        image: "2.jpg",
        description: "Як правильно замовити їжу та напої. (Аудіо + Текст)"
    },
    {
        title: "Урок 3: Як запитатись правильно",
        image: "3.jpeg",
        description: "Як запитувати красиво та граматично правильно. (Відео + Аудіо)"
    }
];

const container = document.getElementById('lessons-container');
let lessonsHTML = "";

for (let i = 0; i < lessonsData.length; i++) {
    lessonsHTML += `
        <article class="lesson-card">
            <h3>${lessonsData[i].title}</h3>
            <img src="${lessonsData[i].image}" alt="${lessonsData[i].title}">
            <p>${lessonsData[i].description}</p>
            <button class="complete-btn" style="margin-top: 10px; padding: 5px 10px; cursor: pointer;">Відзначити як пройдений</button>
        </article>
    `;
}

container.innerHTML = lessonsHTML;

const themeBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

themeBtn.addEventListener('click', function() {
    bodyElement.classList.toggle('light-theme');

    if (bodyElement.classList.contains('light-theme')) {
        themeBtn.textContent = 'Темна тема';
    } else {
        themeBtn.textContent = 'Світла тема';
    }
});

const completeButtons = document.querySelectorAll('.complete-btn');
const countElement = document.getElementById('completed-count');

let savedCount = localStorage.getItem('totalCompleted');
if (savedCount) {
    countElement.textContent = savedCount;
}

completeButtons.forEach(function(button, index) {
    
    if (localStorage.getItem('lesson_' + index) === 'completed') {
        button.parentElement.classList.add('completed-lesson');
        button.textContent = 'Пройдено ✅';
        button.disabled = true; 
    }

    button.addEventListener('click', function() {
        const lessonCard = button.parentElement;

        lessonCard.classList.add('completed-lesson');
        button.textContent = 'Пройдено ✅';
        button.disabled = true;
        
        localStorage.setItem('lesson_' + index, 'completed');

        let currentCount = parseInt(countElement.textContent) || 0;
        let newCount = currentCount + 1;
        
        countElement.textContent = newCount;
        localStorage.setItem('totalCompleted', newCount);
    });
});