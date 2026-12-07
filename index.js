import express from "express";
import logger from "./middleware/logger.js";
import validateBook from "./middleware/validateBook.js";
import sendError from "./helpers/errors.js";

const app = express();

app.use(express.json());
app.use(logger);

let books = [
    {
        id: 1,
        title: "Things Fall Apart",
        author: "Chinua Achebe",
        publishedYear: 1958
    },
    {
        id: 2,
        title: "The River Between",
        author: "Ngugi wa Thiong'o",
        publishedYear: 1965
    },
    {
        id: 3,
        title: "Half of a Yellow Sun",
        author: "Chimamanda Ngozi Adichie",
        publishedYear: 2006
    }
];
app.get("/books", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Books retrieved successfully",
        data: books
    });
});

app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    const book = books.find((book) => book.id === id);

    if (!book) {
        return sendError(res, 404, "Book not found");
    }

    res.status(200).json({
        success: true,
        data: book
    });
});

app.post("/books", validateBook, (req, res) => {
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(book => book.id)) + 1 : 1,
        title: req.body.title,
        author: req.body.author,
        publishedYear: req.body.publishedYear
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: newBook
    });
});


app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    const book = books.find((book) => book.id === id);

    if (!book) {
        return sendError(res, 404, "Book not found");
    }

    books = books.filter((book) => book.id !== id);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: book
    });
});

const PORT = 3000;









app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})