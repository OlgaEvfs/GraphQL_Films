// Ожидаем, пока вся HTML-страница будет загружена
document.addEventListener('DOMContentLoaded', () => {

    // Находим ключевые элементы на странице
    const movieList = document.getElementById('movie-list');
    const addMovieForm = document.getElementById('add-movie-form');
    const editModal = document.getElementById('edit-modal');
    const editMovieForm = document.getElementById('edit-movie-form');
    const closeModalButton = document.querySelector('.close-button');

    // --- Функция для выполнения GraphQL запросов --- //
    const graphqlQuery = async (query, variables = {}) => {
        const response = await fetch('/graphql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query, variables }),
        });
        return await response.json();
    };

    // --- Функция для отображения фильмов --- //
    const displayMovies = (movies) => {
        movieList.innerHTML = ''; // Очищаем текущий список
        movies.forEach(movie => {
            const movieCard = `
                <div class="movie-card" data-id="${movie.id}">
                    <img src="${movie.image}" alt="${movie.name}">
                    <div class="movie-card-content">
                        <h3>${movie.name}</h3>
                        <h4>${movie.genre}</h4>
                        <p>${movie.director}</p>
                        <p>${movie.starring}</p>
                        <p>${movie.description}</p>
                        <p>${movie.url}</p>
                        <div class="price">€${movie.price.toFixed(2)}</div>
                    </div>
                    <div class="movie-card-actions">
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                    </div>
                </div>
            `;
            movieList.innerHTML += movieCard;
        });
    };

    // --- Функция для загрузки фильмов с сервера --- //
    const fetchMovies = async () => {
        const query = `
            query {
                movies {
                    id
                    name
                    genre
                    director
                    starring
                    description
                    url
                    price
                    image
                }
            }
        `;
        const data = await graphqlQuery(query);
        if (data.data && data.data.movies) {
            displayMovies(data.data.movies);
        }
    };

    // Обработчик переключения формы
    const toggleBtn = document.getElementById('toggle-form-btn');
        const form = document.getElementById('add-movie-form');

        // Скрываем форму при загрузке
        form.style.display = 'none';

        toggleBtn.addEventListener('click', () => {
            const isVisible = form.style.display === 'block' || getComputedStyle(form).display === 'block';
            form.style.display = isVisible ? 'none' : 'block';
            toggleBtn.textContent = isVisible ? '+ Add Movie' : '✖ Hide the form';
        });

    // --- Обработчик отправки формы добавления фильмов --- //
    addMovieForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Предотвращаем стандартное поведение формы

        // Собираем данные из формы
        const name = document.getElementById('name').value;
        const genre = document.getElementById('genre').value;
        const director = document.getElementById('director').value;
        const starring = document.getElementById('starring').value;
        const description = document.getElementById('description').value;
        const url = document.getElementById('url').value;
        const price = parseFloat(document.getElementById('price').value);
        const image = '/img/pic.jpg'; // Используем тестовое изображение

        // Формируем GraphQL мутацию для добавления фильма
        const mutation = `
            mutation AddMovie($name: String!, $genre: String!, $director: String!, $starring: String!, $description: String!, $url: String!, $price: Float!, $image: String!) {
                addMovie(name: $name, genre: $genre, director: $director, starring: $starring, description: $description, url: $url, price: $price, image: $image) {
                    id
                    name
                }
            }
        `;

        const variables = { name, genre, director, starring, description, url, price, image };

        // Отправляем мутацию на сервер
        const data = await graphqlQuery(mutation, variables);

        if (data.data && data.data.addMovie) {
            console.log('Фильм успешно добавлен:', data.data.addMovie);
            fetchMovies(); // Обновляем список фильмов на странице
            addMovieForm.reset(); // Очищаем форму
        } else {
            console.error('Ошибка добавления фильма:', data.errors);
        }
    });

    // --- Обработчики кнопок редактирования и удаления --- //
    movieList.addEventListener('click', (e) => {
        const target = e.target;
        const movieCard = target.closest('.movie-card');
        const movieId = movieCard.dataset.id;

        if (target.classList.contains('edit-btn')) {
            openEditModal(movieId);
        } else if (target.classList.contains('delete-btn')) {
            deleteMovie(movieId);
        }
    });

    // --- Функции модального окна редактирования --- //
    const openEditModal = async (movieId) => {
        const query = `
            query GetMovie($id: ID!) {
                movie(id: $id) {
                    name
                    genre
                    director
                    starring
                    description
                    url
                    price
                }
            }
        `;
        const variables = { id: movieId };
        const data = await graphqlQuery(query, variables);

        if (data.data && data.data.movie) {
            const movie = data.data.movie;
            document.getElementById('edit-movie-id').value = movieId;
            document.getElementById('edit-name').value = movie.name;
            document.getElementById('edit-genre').value = movie.genre;
            document.getElementById('edit-director').value = movie.director;
            document.getElementById('edit-starring').value = movie.starring;
            document.getElementById('edit-description').value = movie.description;
            document.getElementById('edit-url').value = movie.url;
            document.getElementById('edit-price').value = movie.price;
            editModal.style.display = 'block';
        }
    };

    const closeEditModal = () => {
        editModal.style.display = 'none';
    };

    closeModalButton.addEventListener('click', closeEditModal);
    window.addEventListener('click', (e) => {
        if (e.target == editModal) {
            closeEditModal();
        }
    });

    // --- Обработчик отправки формы редактирования --- //
    editMovieForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('edit-movie-id').value;
        const name = document.getElementById('edit-name').value;
        const genre = document.getElementById('edit-genre').value;
        const director = document.getElementById('edit-director').value;
        const starring = document.getElementById('edit-starring').value;
        const description = document.getElementById('edit-description').value;
        const url = document.getElementById('edit-url').value;
        const price = parseFloat(document.getElementById('edit-price').value);

        const mutation = `
            mutation Updatemovie($id: ID!, $name: String, $genre: String, $director: String, $starring: String, $description: String, $url: String, $price: Float) {
                updateMovie(id: $id, name: $name, genre: $genre, director: $director, starring: $starring, description: $description, url: $url, price: $price) {
                    id
                }
            }
        `;

        const variables = { id, name, genre, director, starring, description, url, price };

        const data = await graphqlQuery(mutation, variables);

        if (data.data && data.data.updateMovie) {
            console.log('Фильм успешно обновлен');
            closeEditModal();
            fetchMovies();
        } else {
            console.error('Ошибка обновления фильма:', data.errors);
        }
    });

    // --- Функция удаления фильма --- //
    const deleteMovie = async (movieId) => {
        if (!confirm('Вы уверены, что хотите удалить этот фильм?')) {
            return;
        n}

        const mutation = `
            mutation DeleteMovie($id: ID!) {
                deleteMovie(id: $id) {
                    id
                }
            }
        `;

        const variables = { id: movieId };

        const data = await graphqlQuery(mutation, variables);

        if (data.data && data.data.deleteMovie) {
            console.log('Фильм успешно удален');
            fetchMovies();
        } else {
            console.error('Ошибка удаления фильма:', data.errors);
        }
    };

    // --- Изначальная загрузка данных --- //
    // Загружаем фильмы при первом открытии страницы
    fetchMovies();
});