import {
  books, findBookById, addBook, updateBook, removeBook
} from "../data/books.js";

const bookNotFound = (res) => res.status(404).json({ message: "Book not found" });

export function list(req, res) {
  res.json({ count: books.length, data: books });
}

export function search(req, res) {
  const q = String(req.query.q ?? "").toLowerCase();
  const result = books.filter((book) => book.title.toLowerCase().includes(q));
  res.json({ count: result.length, data: result });
}

export function getOne(req, res) {
  const book = findBookById(Number(req.params.id));
  if (!book) return bookNotFound(res);
  res.json(book);
}

export function create(req, res) {
  const { title, price } = req.body ?? {};
  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }
  res.status(201).json(addBook({ title, price }));
}

export function update(req, res) {
  const updated = updateBook(Number(req.params.id), req.body ?? {});
  if (!updated) return bookNotFound(res);
  res.json(updated);
}

export function remove(req, res) {
  if (!removeBook(Number(req.params.id))) return bookNotFound(res);
  res.status(204).send();
}
