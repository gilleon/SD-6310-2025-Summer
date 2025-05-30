SELECT
  reviews.review_date,
  readers.name AS reader_name,
  books.title AS book_title,
  books.author AS book_author,
  reviews.rating,
  reviews.comment
FROM
  reviews
JOIN
  readers ON reviews.reader_id = readers.id
LEFT JOIN
  books ON reviews.book_id = books.id
ORDER BY
  reviews.review_date DESC;