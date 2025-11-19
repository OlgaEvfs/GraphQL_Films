// Импортируем Sequelize
const { Sequelize } = require('sequelize');

// Создаем новый экземпляр Sequelize для подключения к базе данных
// ВАЖНО: Замените 'movie_store', 'root' и '' на имя вашей базы данных,
// имя пользователя и пароль для MySQL.
const sequelize = new Sequelize('movie_store', 'root', '', {
    host: 'localhost', // Хост, на котором запущен ваш сервер MySQL (обычно 'localhost')
    dialect: 'mysql'   // Указываем, что мы используем MySQL
});

// Экспортируем созданный экземпляр sequelize, чтобы использовать его в других частях приложения
module.exports = sequelize;