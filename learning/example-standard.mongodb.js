use("sample_mflix");
db.movies.find(
    {type: "movie", year: {$gte: 2010}, "imdb.rating": {$gte: 8.0}},
    {id: 0, title: 1, year: 1, genres: 1, "imdb.rating": 1}
)
