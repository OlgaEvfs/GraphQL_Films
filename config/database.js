// Импортируем Sequelize
const { Sequelize } = require('sequelize');

// Конфигурация для различных режимов (test или development)
let sequelize;

if (process.env.NODE_ENV === 'test') {
    // В режиме тестирования используем SQLite в памяти
    sequelize = new Sequelize('sqlite::memory:', {
        logging: false // Отключаем логи для чистоты вывода тестов
    });
} else {
    // В обычном режиме используем MySQL
    sequelize = new Sequelize('movie_store', 'root', '', {
        host: 'localhost',
        dialect: 'mysql'
    });
}

// Экспортируем созданный экземпляр sequelize
module.exports = sequelize;