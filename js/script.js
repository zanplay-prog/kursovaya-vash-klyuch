// Просто пример интерактивности: кнопка скроллит к форме
document.getElementById('openForm').addEventListener('click', function() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// Отправка формы (только фронтенд, без сервера)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Спасибо! Ваша заявка отправлена.');
    this.reset();
});




