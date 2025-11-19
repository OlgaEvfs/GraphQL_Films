// Этот скрипт предназначен для первоначального заполнения базы данных текстовыми данными.

// Импортируем модель Movie и экземпляр sequelize
const Movie = require('./models/movie');
const sequelize = require('./config/database');

// Определяем массив с данными для фмльмов
const sampleMovies = [
    {
        name: 'Mickey 17 (2025)',
        genre: 'Sci-Fi / Dark Comedy',
        director: 'Bong Joon-ho',
        starring: 'Robert Pattinson, Naomi Ackie, Steven Yeun, Toni Collette, Mark Ruffalo',
        description: 'A clone known as an “Expendable” is sent on a space mission — but when a duplicate of himself survives, chaos ensues.',
        url: 'https://www.youtube.com/watch?v=mickey17trailer',
        image: '/img/mickey_17.jpg',
        price: 12.00
    },
    {
        name: 'The Smashing Machine (2025)',
        genre: 'Biographical Drama / Sports',
        director: 'Benny Safdie',
        starring: 'Dwayne Johnson, Emily Blunt',
        description: 'Based on the true story of MMA legend Mark Kerr — exploring the highs and lows of fame, addiction, and redemption.',
        url: 'https://www.youtube.com/watch?v=smashingmachinetrailer',
        image: '/img/machine.jpg',
        price: 12.00
    },
    {
        name: 'The Electric State (2025)',
        genre: 'Sci-Fi / Adventure',
        director: 'Anthony & Joe Russo',
        starring: 'Millie Bobby Brown, Chris Pratt, Ke Huy Quan, Woody Harrelson',
        description: 'In a retro-futuristic 1990s America, a girl and her robot companion set off on a journey to find her missing brother.',
        url: 'https://www.youtube.com/watch?v=electricstatetrailer',
        image: '/img/state.jpg',
        price: 11.00
    },
    {
        name: 'Lilo & Stitch (Live-Action, 2025)',
        genre: 'Family / Sci-Fi / Comedy',
        director: 'Dean Fleischer Camp',
        starring: 'Maia Kealoha, Billy Magnussen, Hannah Waddingham, Zach Galifianakis',
        description: 'A live-action reimagining of the beloved Disney classic about a Hawaiian girl and her mischievous alien friend.',
        url: 'https://www.youtube.com/watch?v=lilostitch2025',
        image: '/img/stitch.jpg',
        price: 9.00
    },
    {
        name: 'Bugonia (2025)',
        genre: 'Black Comedy / Satirical Thriller',
        director: 'Yorgos Lanthimos',
        starring: 'Emma Stone, Jesse Plemons, Alicia Silverstone',
        description: 'A surreal comedy where a beekeeper suspects a pharmaceutical magnate might be an alien — full of Lanthimos’ trademark absurdity.',
        url: 'https://www.youtube.com/watch?v=bugoniatrailer',
        image: '/img/bugonia.jpg',
        price: 10.00
    },
    {
        name: 'Franz (2025)',
        genre: 'Biographical Drama',
        director: 'Agnieszka Holland',
        starring: 'Idan Weiss, Jenovéfa Boková, Carol Schuler, Sebastian Schwarz',
        description: 'A poetic retelling of Franz Kafka’s life, from his youth in Prague to his final years.',
        url: 'https://www.youtube.com/watch?v=franztrailer',
        image: '/img/franz.jpg',
        price: 8.00
    },
    {
        name: 'Alpha (2025)',
        genre: 'Spy Action / Thriller',
        director: 'Shiv Rawail',
        starring: 'Alia Bhatt, Sharvari Wagh, Vicky Kaushal, Bobby Deol',
        description: 'The first female-led film in the YRF Spy Universe — an elite agent faces a mission that could change the world.',
        url: 'https://www.youtube.com/watch?v=alphatrailer',
        image: '/img/alpha.jpg',
        price: 10.00
    },
    {
        name: 'Superman (2025)',
        genre: 'Superhero / Action',
        director: 'James Gunn',
        starring: 'David Corenswet, Rachel Brosnahan, Nicholas Hoult, Nathan Fillion',
        description: 'A reboot of the Superman saga, launching James Gunn’s new DC Universe with a younger Clark Kent finding his place between human and Kryptonian worlds.',
        url: 'https://www.youtube.com/watch?v=superman2025',
        image: '/img/superman.jpg',
        price: 11.00
    },
    {
        name: 'Sacrifice (2025)',
        genre: 'Action / Adventure / Dark Comedy',
        director: 'Romain Gavras',
        starring: 'Anya Taylor-Joy, Chris Evans, Salma Hayek, Vincent Cassel',
        description: 'Three people are kidnapped by a radical cult that believes sacrificing them will save humanity — but things take an unexpected turn.',
        url: 'https://www.youtube.com/watch?v=sacrificetrailer',
        image: '/img/sacrifice.jpg',
        price: 12.00
    },
    {
        name: 'By Design (2025)',
        genre: 'Drama / Surreal Comedy',
        director: 'Amanda Kramer',
        starring: 'Juliette Lewis, Mamoudou Athie, Melanie Griffith, Robin Tunney',
        description: 'A bizarre story about a woman who mysteriously swaps bodies with a chair — a mix of absurdism and dark humor.',
        url: 'https://www.youtube.com/watch?v=bydesigntrailer',
        image: '/img/design.jpg',
        price: 8.00
    },
    {
        name: 'Dracula (2025)',
        genre: 'Satire / Comedy-Drama',
        director: 'Radu Jude',
        starring: 'Adonis Tanța, Gabriel Spahiu, Oana Mardare, Șerban Pavlu',
        description: 'A modern Romanian take on the Dracula myth, blending dark humor and social commentary.',
        url: 'https://www.youtube.com/watch?v=draculatrailer',
        image: '/img/dracula.jpg',
        price: 8.00
    },
    {
        name: 'The Love That Remains (2025)',
        genre: 'Drama',
        director: 'Hlynur Pálmason',
        starring: 'Saga Garðarsdóttir, Sverrir Gudnason, Ída Mekkín Hlynsdóttir',
        description: 'A deeply emotional story about human connections and love that transcends time and place.',
        url: 'https://www.youtube.com/watch?v=thelovethatremainstrailer',
        image: '/img/remains.jpg',
        price: 8.00
    }
];

// Функция для синхронизации базы данных и заполнения данными
const setupDatabase = async () => {
    try {
        // Синхронизируем все модели с базой данных.
        // { force: true } удалит существующие таблицы и создаст их заново.
        // Это полезно для сброса данных во время разработки.
        await sequelize.sync({ force: true });
        console.log('База данных и таблицы успешно созданы!');

        // Массово добавляем все фильмы из нашего массива в таблицу Movie
        await Movie.bulkCreate(sampleMovies);
        console.log('Текстовые данные успешно загружены!');

    } catch (error) {
        console.error('Ошибка при настройке базы данных:', error);
    } finally {
        // Закрываем соединение с базой данных после завершения работы
        await sequelize.close();
        console.log('Соединение с базой данных закрыто.');
    }
};

// Вызываем функцию для выполнения настройки
setupDatabase();