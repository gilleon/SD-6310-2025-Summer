// Get user's existing review for a specific book
export async function getUserBookReview(req, res, db) {
  try {
    const { readerId, bookId } = req.params;
    const review = await db.oneOrNone(
      `SELECT reviews.*, readers.name as reader_name
       FROM reviews
       LEFT JOIN readers ON reviews.reader_id = readers.id
       WHERE reader_id = $1 AND book_id = $2`,
      [readerId, bookId]
    );
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Set reading status to "In Progress"
export async function startReading(req, res, db) {
  try {
    const { readerId, bookId } = req.body;
    
    const result = await db.one(
      `INSERT INTO reviews (reader_id, book_id, reading_status) 
       VALUES ($1, $2, 'In Progress')
       ON CONFLICT (reader_id, book_id) 
       DO UPDATE SET reading_status = 'In Progress', updated_at = NOW()
       RETURNING *`,
      [readerId, bookId]
    );
    
    res.json({ message: "Started reading book", review: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Mark book as finished with rating, emoji, and comment
export async function finishReading(req, res, db) {
  try {
    const { readerId, bookId, rating, emoji, comment } = req.body;
    
    const result = await db.one(
      `INSERT INTO reviews (reader_id, book_id, reading_status, rating, emoji, comment)
       VALUES ($1, $2, 'Finished', $3, $4, $5)
       ON CONFLICT (reader_id, book_id)
       DO UPDATE SET 
         reading_status = 'Finished',
         rating = $3,
         emoji = $4,
         comment = $5,
         updated_at = NOW()
       RETURNING *`,
      [readerId, bookId, rating, emoji, comment]
    );
    
    res.json({ message: "Book marked as finished", review: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Get all reactions/reviews for a specific book
export async function getBookReactions(req, res, db) {
  try {
    const { bookId } = req.params;
    
    const reactions = await db.any(
      `SELECT readers.name, reviews.rating, reviews.emoji, reviews.comment as notes, reviews.reading_status
       FROM reviews 
       JOIN readers ON reviews.reader_id = readers.id
       WHERE reviews.book_id = $1 AND reviews.reading_status IS NOT NULL`,
      [bookId]
    );
    
    res.json(reactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Get all reviews for a specific reader
export async function getReaderReviews(req, res, db) {
  try {
    const { readerId } = req.params;
    
    const reviews = await db.any(
      `SELECT reviews.*, books.title, books.author
       FROM reviews 
       JOIN books ON reviews.book_id = books.id
       WHERE reviews.reader_id = $1
       ORDER BY reviews.review_date DESC`,
      [readerId]
    );
    
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Update reading status (for "Want to Read", etc.)
export async function updateReadingStatus(req, res, db) {
  try {
    const { readerId, bookId, status } = req.body;
    
    const result = await db.one(
      `INSERT INTO reviews (reader_id, book_id, reading_status)
       VALUES ($1, $2, $3)
       ON CONFLICT (reader_id, book_id)
       DO UPDATE SET reading_status = $3, updated_at = NOW()
       RETURNING *`,
      [readerId, bookId, status]
    );
    
    res.json({ message: "Reading status updated", review: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}