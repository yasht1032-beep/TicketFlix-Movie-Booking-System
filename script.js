function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (query) {
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        return false; // Prevent form submission
    } else {
        alert("Please enter a search term.");
        return false; // Prevent form submission
    }
}

// Optional: Manual slide controls using buttons
document.querySelector('.prev').addEventListener('click', () => moveSlide(-1));
document.querySelector('.next').addEventListener('click', () => moveSlide(1));

const movieDatabase = ["Inception", "Titanic", "Avatar", "The Matrix", "Avengers"];

// Function to clear the "no results" message when user starts typing
function clearMessage() {
    document.getElementById("noResultsMessage").innerHTML = "";
}

// Function to perform search
function performSearch() {
    // Get the search query from the input field
    var query = document.getElementById("searchInput").value.trim().toLowerCase();

    // Check if the search query matches any movie in the simulated database
    var found = movieDatabase.some(function(movie) {
        return movie.toLowerCase().includes(query);
    });

    // If no movie is found, display the "no movie" message
    if (!found || query === "") {
        document.getElementById("noResultsMessage").innerHTML = "No such result found";
    } else {
        // If a movie is found, you can redirect or display a success message
        document.getElementById("noResultsMessage").innerHTML = "Movie found!";
    }
}

// Capture 'Enter' key to trigger the search
document.getElementById("searchInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        performSearch();
    }
});

const movies = [
    { title: 'Inception', url: 'https://www.imdb.com/title/tt1375666/', image: 'https://m.media-amazon.com/images/M/MV5BMmViMTY5NDctNjQ2ZS00ZDg3LTg3YzItOTRiYjBiMjAxZDgxXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_UX40_CR0,0,40,60_AL_.jpg' },
    { title: 'The Dark Knight', url: 'https://www.imdb.com/title/tt0468569/', image: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzEtZjRhMy00NjdiLWE1YzEtZjI2NGQyN2U5ZGE2XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_UX40_CR0,0,40,60_AL_.jpg' },
    { title: 'Interstellar', url: 'https://www.imdb.com/title/tt0816692/', image: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3ZTAtZjYxNS00ZTgzLTkzNzMtZTQ2ZWM0YjM1ODU5XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_UX40_CR0,0,40,60_AL_.jpg' },
    { title: 'Fight Club', url: 'https://www.imdb.com/title/tt0137523/', image: 'https://m.media-amazon.com/images/M/MV5BMmEzYjY2MDQtN2I4MC00ZDZlLWExNzEtZTVjNzRhZGUzMGRjXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_UX40_CR0,0,40,60_AL_.jpg' },
    { title: 'Pulp Fiction', url: 'https://www.imdb.com/title/tt0110912/', image: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3ZTAtZjYxNS00ZTgzLTkzNzMtZTQ2ZWM0YjM1ODU5XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_UX40_CR0,0,40,60_AL_.jpg' }
];

function populateSuggestions(suggestions) {
    const suggestionsBox = document.getElementById('suggestionsBox');
    suggestionsBox.innerHTML = '';
    if (suggestions.length > 0) {
        suggestions.forEach(movie => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.innerHTML = `
                <img src="${movie.image}" alt="${movie.title}">
                <a href="${movie.url}" target="_blank">${movie.title}</a>
            `;
            suggestionsBox.appendChild(suggestionItem);
        });
        suggestionsBox.style.display = 'block';
    } else {
        suggestionsBox.innerHTML = '<div class="no-results">No results found</div>';
        suggestionsBox.style.display = 'block';
    }
}

function filterSuggestions() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    if (query.length > 0) {
        const filteredMovies = movies.filter(movie => movie.title.toLowerCase().startsWith(query));
        populateSuggestions(filteredMovies);
    } else {
        document.getElementById('suggestionsBox').style.display = 'none';
    }
}

document.addEventListener('click', (event) => {
    const suggestionsBox = document.getElementById('suggestionsBox');
    const searchContainer = document.querySelector('.search-container');
    if (!searchContainer.contains(event.target)) {
        suggestionsBox.style.display = 'none';
    }
});

    // JavaScript to enhance smooth scrolling for older browsers
    document.querySelectorAll('.scroll-link').forEach(link => {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          const targetId = this.getAttribute('href').substring(1);
          const targetElement = document.getElementById(targetId);
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        });
      });