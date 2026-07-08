use("sample_mflix");

//Exercise 2

//What is an example of  type “movie” and rated “TV-G” look like?
//db.movies.findOne({ type: "movie", rated: "TV-G" })

//How many movies are there in “movie” type and “TV-G” rated?
//db.movies.find({ type: "movie", rated: "TV-G" }).count()


//Exercise 3

//How many theaters does AL state has?
//db.theaters.find({ "location.address.state": "AL" }).count()
//How many theaters does La Quinta city has?
//db.theaters.find({ "location.address.city": "La Quinta" }).count()
//What is an example of each documents of above like? 19, 1
//db.theaters.findOne({ "location.address.city": "La Quinta" })

//Exercise 4
//How many movies mentioned American in their plot?
//db.movies.find({ plot: { $regex: "American", $options: "i" } }).count()
//How many movies does end plot (sentence) with the word street.
//db.movies.find({ plot: { $regex: "street.$", $options: "i" } }).count()
//What does the data of above examples look like?
//db.movies.find({ plot: { $regex: "street.$", $options: "i" } })

//Exercise 5
//What are top 5 runtime movies?
//db.movies.find({}).sort({ runtime: -1 }).limit(5)
//What are top 5 runtime movies that less than 60 minutes?
//db.movies.find({ runtime: { $lt: 60 } }).sort({ runtime: -1 }).limit(5)
//I was born in 1955, which 3 movies should I watch in next 10 years?
//db.movies.find({ year: { $gt: 1954, $lt: 1966 } }).sort({ year: 1 }).limit(3)
//How many movies were released during 1990 - 2000?
//db.movies.find({ released: { $gte: ISODate("1990-01-01T00:00:00Z"), $lt: ISODate("2001-01-01T00:00:00Z") } }).count()

//Exercise 6

//Find all movies in the "movies" collection released between 1950 and 1970 (inclusive) that are documented as being shown in countries located in the USA.
/*db.movies.find({
  countries: {$in: ["USA"]},
  year: {$gte: 1950, $lte: 1970}
}) */




//What is the number of movies in the "movies" collection with genres "Drama" and "History" released after the year 1970?
/*db.movies.find({ 
  genres: { $all: ["Drama", "History"] },
  released: { $gt: ISODate("1970-01-01T00:00:00Z") }
}).count()
*/



//In how many films is Roy L. McCardell credited as an actor?
/*db.movies.find({ cast: "Roy L. McCardell" }).count()*/




//How many movies did Hal Roach directed?
/*db.movies.find({ directors: "Hal Roach" }).count()*/




//What is the movie with the earliest release year directed by Hal Roach?
/*db.movies.find({ directors: { $in: ["Hal Roach"] } });*/




//How many awards did Hal Roach’s movies win?

db.movies.find(
{ 
directors: { $in: ["Hal Roach"] } 
}, 
{
title: 1, 
"awards.wins": 1, 
_id: 0 
}
);











