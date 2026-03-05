const request = require('supertest');
const app = require('../server');
const sequelize = require('../config/database');
const Movie = require('../models/movie');

beforeAll(async () => {
    await sequelize.sync({ force: true });
});

afterAll(async () => {
    await sequelize.close();
});

describe('GraphQL Movie API', () => {

    test('Должен возвращать пустой список фильмов в начале', async () => {
        const query = `query { movies { id name } }`;
        const response = await request(app).post('/graphql').send({ query });
        expect(response.body.data.movies).toEqual([]);
    });

    test('Должен успешно добавить новый фильм', async () => {
        const mutation = `
            mutation {
                addMovie(
                    name: "Interstellar",
                    genre: "Sci-Fi",
                    director: "Christopher Nolan",
                    starring: "Matthew McConaughey",
                    description: "A team of explorers travel through a wormhole in space.",
                    url: "https://youtube.com/interstellar",
                    price: 18.0,
                    image: "/img/interstellar.jpg"
                ) {
                    id
                    name
                }
            }
        `;
        const response = await request(app).post('/graphql').send({ query: mutation });
        expect(response.body.data.addMovie.name).toBe("Interstellar");
    });

    test('Должен получить один фильм по ID', async () => {
        // Сначала найдем фильм в базе (созданный в прошлом тесте)
        const movieInDb = await Movie.findOne({ where: { name: "Interstellar" } });
        
        const query = `
            query {
                movie(id: "${movieInDb.id}") {
                    id
                    name
                    director
                }
            }
        `;
        const response = await request(app).post('/graphql').send({ query });
        
        expect(response.body.data.movie.name).toBe("Interstellar");
        expect(response.body.data.movie.director).toBe("Christopher Nolan");
    });

    test('Должен обновить данные фильма', async () => {
        const movieInDb = await Movie.findOne({ where: { name: "Interstellar" } });
        
        const mutation = `
            mutation {
                updateMovie(id: "${movieInDb.id}", name: "Interstellar: Special Edition", price: 20.0) {
                    id
                    name
                    price
                }
            }
        `;
        const response = await request(app).post('/graphql').send({ query: mutation });
        
        expect(response.body.data.updateMovie.name).toBe("Interstellar: Special Edition");
        expect(response.body.data.updateMovie.price).toBe(20.0);
        
        // Проверяем в БД
        const updatedMovie = await Movie.findByPk(movieInDb.id);
        expect(updatedMovie.name).toBe("Interstellar: Special Edition");
    });

    test('Должен выдать ошибку при обновлении несуществующего фильма', async () => {
        const mutation = `
            mutation {
                updateMovie(id: "999", name: "Ghost Movie") {
                    id
                }
            }
        `;
        const response = await request(app).post('/graphql').send({ query: mutation });
        
        expect(response.body.errors).toBeDefined();
        expect(response.body.errors[0].message).toBe("Фильм не найден");
    });

    test('Модель не должна позволять создавать фильм без названия', async () => {
        try {
            await Movie.create({ genre: 'Action', director: 'X', starring: 'Y', description: 'Z', url: 'U', price: 0, image: 'I' });
        } catch (error) {
            expect(error.name).toBe('SequelizeValidationError');
        }
    });

    test('Должен успешно удалить фильм', async () => {
        const movie = await Movie.create({
            name: "Delete Me", genre: "Trash", director: "N", starring: "N", description: "D", url: "U", price: 5, image: "I"
        });

        const mutation = `mutation { deleteMovie(id: "${movie.id}") { id } }`;
        const response = await request(app).post('/graphql').send({ query: mutation });

        expect(response.body.data.deleteMovie.id).toBe(movie.id.toString());
        const found = await Movie.findByPk(movie.id);
        expect(found).toBeNull();
    });
});