# Семинар 4: эвдэрсэн API-ийн 7 алдаа

| № | Алдаа | Шинж тэмдэг | Засвар |
|---|---|---|---|
| 1 | Import-д `.js` дутуу | `ERR_MODULE_NOT_FOUND`, сервер асахгүй | `books.router.js` |
| 2 | `notFound` дээр байсан, router `/books` префиксгүй | Бүх хүсэлт 404 | `app.use("/books", booksRouter)`, дараа нь `notFound` |
| 3 | `logger` `next()` дуудаагүй | Хүсэлт гацна | `next()` нэмэх |
| 4 | `express.json()` хамгийн доор | `req.body` undefined, 500 | Route-уудаас дээш гаргах |
| 5 | `Number()` хийгээгүй | `GET /books/1` 404 | `Number(req.params.id)` |
| 6 | Validation-д `return` мартсан | `Cannot set headers after they are sent` | `return res.status(400)...` |
| 7 | `/:id` нь `/search`-ээс дээр | `/books/search` 404 | `/search`-ийг дээр бичих |
