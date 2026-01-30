const API_Key = `7aaa32fd5e83248a863f0b89a681ca60`

export const Request = {
	TrendingMovies:`trending/movie/day?api_key=${API_Key}&language=en-US`,
	UpcomingMovies:`movie/upcoming?api_key=${API_Key}&language=en-US&page=1`,
	PopularMovies:`movie/popular?api_key=${API_Key}&language=en-US&page=1`,
	TopRatedMovies:`movie/top_rated?api_key=${API_Key}&language=en-US&page=1`,
}