
// Отримання елементів сторінки
const themeToggle = document.querySelector('#themeToggle');

const likeButtons = document.querySelectorAll('.like-button');

const reviewForm = document.querySelector('#reviewForm');
const reviewName = document.querySelector('#reviewName');
const reviewText = document.querySelector('#reviewText');

const reviewCount = document.querySelector('#reviewCount');
const reviewList = document.querySelector('#reviewList');

// Перемикання світлої та темної теми
themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('light-theme');

    if (document.body.classList.contains('light-theme')) {
        themeToggle.textContent = 'Dark Theme';
    } else {
        themeToggle.textContent = 'Light Theme';
    }
});

// Лічильник вподобань
likeButtons.forEach(function (button) {

    button.addEventListener('click', function () {

        const countElement = button.querySelector('.like-count');
        const iconElement = button.querySelector('.like-icon');

        let count = Number(countElement.textContent);

        if (button.classList.contains('liked')) {
            count--;
            button.classList.remove('liked');
            iconElement.textContent = '♡';
        } else {
            count++;
            button.classList.add('liked');
            iconElement.textContent = '♥';
        }

        countElement.textContent = count;

    });

});

// Додавання відгуків
reviewForm.addEventListener('submit', function (event) {

    // Заборона перезавантаження сторінки
    event.preventDefault();

    // Отримання значень із форми
    const name = reviewName.value.trim();
    const message = reviewText.value.trim();

    // Перевірка заповнення полів
    if (name.length < 2 || message.length < 5) {
        alert('Please enter a valid name and review.');
        return;
    }

    // Створення нового елемента відгуку
    const reviewItem = document.createElement('article');
    reviewItem.classList.add('review-item');

    const nameElement = document.createElement('h3');
    nameElement.textContent = name;

    const messageElement = document.createElement('p');
    messageElement.textContent = message;

    // Додавання елементів на сторінку
    reviewItem.append(nameElement, messageElement);
    reviewList.append(reviewItem);

    // Оновлення лічильника
    const currentCount = reviewList.querySelectorAll('.review-item').length;
    reviewCount.textContent = currentCount;

    // Очищення форми
    reviewForm.reset();

    // Повідомлення користувачу
    alert('Thank you for your review!');

});
// Відстеження прокручування сторінки (BOM)
window.addEventListener('scroll', function () {

    if (window.scrollY > 300) {
        themeToggle.classList.add('scrolled');
    } else {
        themeToggle.classList.remove('scrolled');
    }

});