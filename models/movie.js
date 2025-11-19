// Импортируем необходимые типы данных из Sequelize
const { DataTypes } = require('sequelize');
// Импортируем экземпляр Sequelize из файла конфигурации
const sequelize = require('../config/database');

// Определяем модель 'Movie'
const Movie = sequelize.define('Movie', {
    // Поле id будет создано автоматически как первичный ключ

    // Название фильма
    name: {
        type: DataTypes.STRING, // Тип данных - строка
        allowNull: false // Поле не может быть пустым
    },
    // Жанр фильма
    genre: {
        type: DataTypes.STRING, 
        allowNull: false
    },
    // Режиссер фильма
    director: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // Актеры в главных ролях
    starring: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // Описание фильма
    description: {
        type: DataTypes.TEXT, // Тип данных - текст (для длинных описаний)
        allowNull: false // Поле не может быть пустым
    },
    // URL-картинки
    url: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // Цена фильма
    price: {
        type: DataTypes.FLOAT, // Тип данных - число с плавающей точкой
        allowNull: false // Поле не может быть пустым
    },
    // Путь к изображению игрушки
    image: {
        type: DataTypes.STRING,
        allowNull: false // Поле не может быть пустым
    }
});

// Экспортируем модель Movie
module.exports = Movie;