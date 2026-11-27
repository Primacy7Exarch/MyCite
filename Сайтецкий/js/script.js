// ---------- Скрипт сайта ----------

// Подставляем текущий год в подвал (элемент с id="year", если он есть на странице)
var yearElement = document.getElementById("year");
if (yearElement !== null) {
  yearElement.innerHTML = new Date().getFullYear();
}

// ---------- Проверка формы обратной связи ----------
var form = document.getElementById("feedbackForm");

if (form !== null) {
  form.onsubmit = function (event) {
    event.preventDefault();          // не перезагружаем страницу

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var ok = true;

    // Имя: не короче 2 символов
    if (name.length < 2) {
      document.getElementById("nameError").innerHTML = "Введите имя (минимум 2 символа).";
      ok = false;
    } else {
      document.getElementById("nameError").innerHTML = "";
    }

    // Email: в нём должны быть символы @ и точка
    if (email.indexOf("@") < 1 || email.indexOf(".") < 0) {
      document.getElementById("emailError").innerHTML = "Введите правильный адрес электронной почты.";
      ok = false;
    } else {
      document.getElementById("emailError").innerHTML = "";
    }

    // Сообщение: не короче 10 символов
    if (message.length < 10) {
      document.getElementById("messageError").innerHTML = "Сообщение должно быть не короче 10 символов.";
      ok = false;
    } else {
      document.getElementById("messageError").innerHTML = "";
    }

    var result = document.getElementById("formMessage");
    if (ok) {
      result.innerHTML = "Спасибо, " + name + "! Ваше сообщение отправлено.";
      form.reset();                  // очищаем поля
    } else {
      result.innerHTML = "";
    }
  };
}
