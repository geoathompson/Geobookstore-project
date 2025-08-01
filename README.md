# Geo’s Bookstore 📚

This is a simple web application that lets users add and delete books using a live API. Built as part of the DOM and AJAX assignment for the Path2Tech App Development course.

---

## ✅ Features

- 📥 Add new books with title and author
- 🗑️ Delete existing books from the list
- 📡 Uses `fetch()` to call a live API
- 🎨 Styled with Tailwind CSS
- 🧠 DOM manipulation using JavaScript
- 🔥 Responsive, clean user interface

---

## 🧱 Technologies Used

- HTML5
- CSS3 (Tailwind CSS)
- JavaScript (ES6)
- [Bookstore API](https://bookstore-api-six.vercel.app/api/books)

---

## 🚀 How It Works

1. **User adds a new book**
    - Enters Title and Author
    - Clicks "Add Book" button
    - Sends `POST` request to API

2. **Books Display**
    - On page load, app fetches existing books from the API using `GET`
    - Books are dynamically added to the DOM

3. **Delete Book**
    - Clicking "Delete" sends a `DELETE` request
    - If successful, book is removed from the DOM

---

## 💻 How to Run This Project

1. Clone this repository:
    ```bash
    git clone https://github.com/YOUR-USERNAME/geos-bookstore.git
    ```
2. Navigate to the project directory:
    ```bash
    cd geos-bookstore
    ```
3. Open `index.html` in your browser.

---

## 📂 Project Structure

```
geos-bookstore/
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## 📝 Credits

Created by Geo Giovanni for Path2Tech.

---

## 📄 License

This project is licensed under the MIT License.