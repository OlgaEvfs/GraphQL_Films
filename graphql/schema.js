// Импортируем необходимые компоненты из библиотеки graphql
const { GraphQLObjectType, GraphQLSchema, GraphQLID, GraphQLString, GraphQLList, GraphQLFloat, GraphQLNonNull } = require('graphql');

// Импортируем нашу модель Movie
const Movie = require('../models/movie');

// Определяем GraphQL тип для нашей модели Film
// Это как бы "шаблон" для GraphQL, описывающий поля модели
const MovieType = new GraphQLObjectType({
    name: 'Movie',
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        genre: { type: GraphQLString },
        director: { type: GraphQLString },
        starring: { type: GraphQLString },
        description: { type: GraphQLString },
        url: { type: GraphQLString},
        price: { type: GraphQLFloat },
        image: { type: GraphQLString }
    })
});

// Определяем корневые  запросы (Queries)
// Это точки входа для получения данных
const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        // Запрос для получения одной фильма по ID
        movie: {
            type: MovieType,
            args: { id: { type: new GraphQLNonNull(GraphQLID) } }, // Аргумент id обязателен
            resolve(parent, args) {
                // Логика получения данных из БД
                return Movie.findByPk(args.id);
            }
        },
        // Запрос для получения списка всех фильмов
        movies: {
            type: new GraphQLList(MovieType),
            resolve(parent, args) {
                // Логика получения всех фильмов
                return Movie.findAll();
            }
        }
    }
});

// Определяем мутации (Mutations)
// Это точки входа для изменения данных (созданиеб обновление, удаление)
const Mutation = new GraphQLObjectType({
    name: 'Mutation',
    fields: {
        // Мутация для добавления новой игрушки
        addMovie: {
            type: MovieType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                genre: { type: new GraphQLNonNull(GraphQLString) },
                director: { type: new GraphQLNonNull(GraphQLString) },
                starring: { type: new GraphQLNonNull(GraphQLString) },
                description: { type: new GraphQLNonNull(GraphQLString) },
                url: { type: new GraphQLNonNull(GraphQLString) },
                price: { type: new GraphQLNonNull(GraphQLFloat) },
                image: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve(parent, args) {
                // Создаем новый фильм в базе данных
                const movie = new Movie({
                    name: args.name,
                    genre: args.genre,
                    director: args.director,
                    starring: args.starring,
                    description: args.description,
                    url: args.url,
                    price: args.price,
                    image: args.image
                });
                return movie.save();
            }
        },
        // Мутация для обнобления фильма
        updateMovie: {
            type: MovieType,
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
                name: { type: GraphQLString},
                genre: { type: GraphQLString},
                director: { type: GraphQLString},
                starring: { type: GraphQLString},
                description: { type: GraphQLString },
                url: { type: GraphQLString},
                price: { type: GraphQLFloat }
            },
            async resolve(parent, args) {
                const movie = await Movie.findByPk(args.id);
                if (!movie) {
                    throw new Error('Фильм не найден');
                }
                // Обновляем поля, если они были переданы в аргументах 
                movie.name = args.name || movie.name;
                movie.genre = args.genre || movie.genre;
                movie.director = args.director || movie.director;
                movie.starring = args.starring || movie.starring;
                movie.description = args.description || movie.description;
                movie.url = args.url || movie.url;
                movie.price = args.price || movie.price;
                return movie.save();
            }
        },
        // Мутация для удаления фильма
        deleteMovie: {
            type: MovieType,
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) }
            },
            async resolve(parent, args) {
                const movie = await Movie.findByPk(args.id);
                if (!movie) {
                    throw new Error('Фильм не найден');
                }
                await movie.destroy();
                return movie;
            }
        }
    }
});

// Создаем и экспортируем схему GraphQL
module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation
});