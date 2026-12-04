
//array of book objects
let MyLibrary = [];

function addLocalStorage() {
    const savedLibrary = localStorage.getItem("library");
    const defaultLibrary = [
        { title: "The Great Gatsby", author: "F. Scott Fitzgerald", pages: 180, read: true },
        { title: "To Kill a Mockingbird", author: "Harper Lee", pages: 281, read: false }
    ];

    if (savedLibrary === null) {
        MyLibrary = defaultLibrary;
        localStorage.setItem("library", JSON.stringify(MyLibrary));
    } else {
        try {
            const parsedLibrary = JSON.parse(savedLibrary);
            MyLibrary = Array.isArray(parsedLibrary) ? parsedLibrary : defaultLibrary;
        } catch (error) {
            console.error("Could not load the saved library:", error);
            MyLibrary = defaultLibrary;
        }
    }
    renderBooks();
}

//Main container for the book cards
const books = document.querySelector(".bookshelf");

//function to create a new book object
function createBookElement(el, content, className) {
  const element = document.createElement(el);
  element.textContent = content;
  element.setAttribute("class", className);
  return element;
}

//function to create the read status element and toggle button
function createReadElement(bookItem, book) {
    const read = document.createElement("div");
    read.classList.add("read-control");
    const status = createBookElement("span", book.read ? "Read" : "Not Read Yet", "read-status");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.classList.add("read-toggle");
    toggle.setAttribute("aria-pressed", String(book.read));
    toggle.setAttribute("aria-label", `Mark ${book.title} as ${book.read ? "not read" : "read"}`);
    toggle.innerHTML = '<span class="read-toggle-knob"></span>';
    toggle.addEventListener("click", () => {
        book.read = !book.read;
        saveAndRenderBooks();
    });
    if (book.read) {
        toggle.classList.add("is-read");
        bookItem.classList.add("read-checked");
    }
    read.append(status, toggle);
    return read;
}  

//function to create the edit icon and its event listener

function createEditIcons(books) {
    const editIcon = document.createElement("img");
    editIcon.src = "icons/edit.svg";
    editIcon.setAttribute("class", "edit-icon");
    editIcon.addEventListener("click", (e) => {
        console.log(book)
    });
    return editIcon;
}

//function to create the icons for each book card
function createIcons() {
    const div = createBookElement("div", null, "icons");
    const icon1 = document.createElement("img");
    icon1.src = "icons/bookmark.svg";
    const icon2 = document.createElement("img");
    icon2.src = "icons/delete.svg";
    const icon3 = document.createElement("img");
    icon3.src = "icons/info.svg";

    div.appendChild(icon1);
    div.appendChild(icon2);
    div.appendChild(icon3);
    return div;
}

function deleteBook(index) {
    MyLibrary.splice(index, 1);
    saveAndRenderBooks();
}

//function to create a book card and append it to the main container
function createBookItem(book, index) {
    const bookItem = document.createElement("div");
    bookItem.setAttribute("id", index);
    bookItem.setAttribute("key", index);
    bookItem.setAttribute("class", "card book");
    bookItem.appendChild(
        createBookElement("h1", `Title:  ${book.title}`, "book-title"));
    bookItem.appendChild(
        createBookElement("h2", `Author:  ${book.author}`, "book-title"));
    bookItem.appendChild(
        createBookElement("h2", `Pages:  ${book.pages}`, "book-title"))
    bookItem.appendChild(createReadElement(bookItem,book));  
    bookItem.appendChild(createBookElement("button", "X", "remove-button"));
    bookItem.appendChild(createIcons());
    bookItem.appendChild(createEditIcons(books));

        bookItem.querySelector(".remove-button").addEventListener("click", () => {   
            deleteBook(index);
        }); 

    books.insertAdjacentElement("afterbegin", bookItem);
}

//function to render the book cards on the page
function renderBooks() {
    books.textContent = "";
    books.replaceChildren();
    MyLibrary.forEach((book, index) => {
        createBookItem(book, index);
    })
}

function saveAndRenderBooks() {
    localStorage.setItem("library", JSON.stringify(MyLibrary));
    renderBooks();
}

function setupAddBookModal() {
    const modal = document.querySelector("#modal");
    const openButton = document.querySelector(".add-book");
    const closeButton = modal.querySelector(".close");
    const form = document.querySelector("#add-book-form");

    function closeModal() {
        modal.style.display = "none";
    }

    openButton.addEventListener("click", () => {
        modal.style.display = "block";
        form.querySelector("[name='title']").focus();
    });
    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.style.display === "block") closeModal();
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        MyLibrary.push({
            title: formData.get("title").trim(),
            author: formData.get("author").trim(),
            pages: Number(formData.get("pages")),
            read: formData.has("read")
        });
        saveAndRenderBooks();
        form.reset();
        closeModal();
    });
}

setupAddBookModal();
addLocalStorage();


/*function Book(title, author, pages, read) {
      if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
      return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}`;
    }
}  */





