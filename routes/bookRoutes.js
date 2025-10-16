const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");

//get al books with router
router.get("/", bookController.getAllBooks);
router.get("/", bookController.getBookById);
router.post("/", bookController.createBook);
router.put("/", bookController.updateBook);
router.delete("/", bookController.deleteBook);

module.exports = router;
