const booksContainer = document.getElementById('books-container');
const form = document.getElementById('book-form');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');


form.addEventListener('submit', function (event) {
  event.preventDefault();

  const title = titleInput.value;
  const author = authorInput.value;

  // POST the new book to the API
  fetch('https://bookstore-api-six.vercel.app/api/books', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, author }),
  })
    .then(response => response.json())
    .then(book => {
      const bookCard = document.createElement('div');
      bookCard.className = 'bg-white p-4 rounded shadow';

      bookCard.innerHTML = `
        <h3 class="text-lg font-semibold">${book.title}</h3>
        <p class="text-sm text-gray-600 mb-2">by ${book.author}</p>
        <button class="delete-btn bg-red-500 text-white px-2 py-1 rounded">Delete</button>
      `;

      const deleteBtn = bookCard.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', () => {
        bookCard.remove();
      });

      booksContainer.appendChild(bookCard);
      titleInput.value = '';
      authorInput.value = '';
    })
    .catch(error => {
      console.error('Error saving book:', error);
    });
});

  titleInput.value = '';
  authorInput.value = '';

// Fetch and display existing books on page load
fetch('https://bookstore-api-six.vercel.app/api/books')
  .then(response => response.json())
  .then(books => {
    books.forEach(book => {
      const bookCard = document.createElement('div');
      bookCard.className = 'bg-white p-4 rounded shadow';

      bookCard.innerHTML = `
        <h3 class="text-lg font-semibold">${book.title}</h3>
        <p class="text-sm text-gray-600 mb-2">by ${book.author}</p>
        <button class="delete-btn bg-red-500 text-white px-2 py-1 rounded">Delete</button>
      `;

      // Add delete button functionality
      const deleteBtn = bookCard.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', () => {
   fetch(`https://bookstore-api-six.vercel.app/api/books/${book._id}`, {
  method: 'DELETE'
})
  .then(response => response.json())
  .then(() => {
    bookCard.remove();
  })
  .catch(error => {
    console.error('Error deleting book:', error);
  });

      });

      booksContainer.appendChild(bookCard);
    });
  })
  .catch(error => {
    console.error('Error fetching books:', error);
  });
