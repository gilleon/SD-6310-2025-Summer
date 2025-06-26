
const handleGetMovies = async (db, req, res) => {
  const movies = await db.any('SELECT * FROM movies')
  res.status(200).json(movies)
}

const handlePostMovies = async (db, req, res) => {
    
    const {title, genre, release_year} = req.body;
    console.log(title, genre, release_year);

    const query = `
    INSERT INTO movies (title, release_year, genre)
    VALUES ($1,$2,$3 )`

    console.log(query)
    await db.any(query, [title, release_year, genre]);

    res.status(201).json({
      message: "Movie added successfully",
     })
}
export {handleGetMovies, handlePostMovies}

