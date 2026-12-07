import sendError from "../helpers/errors.js";

const validateBook = (req, res, next) => {
    const { title, author, publishedYear } = req.body || {};

    if (!title || !author || !Number.isInteger(publishedYear) || publishedYear <= 0) {
        return sendError(res, 400, "Title, author and publishedYear are required");
    }
    

    next();
};

export default validateBook;