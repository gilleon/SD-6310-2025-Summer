const buildTriviaURL = (amount) => {
    return `https://opentdb.com/api.php?amount=${amount}`;
};

const fetchTriviaData = async (amount) => {
    const url = buildTriviaURL(amount);
    const response = await fetch(url);
    return await response.json();
};

const getTrivia = async (req, res) => {
    // Set initial status to 200
  let status = 200;
  let data = {}; // Empty data for JSON res

  try {
    // Get number of questions from query if exists
    const { numberOfQuestion } = req.query;
    // Parse query if invalid or non existent assume 10
    const amount =
      parseInt(numberOfQuestion) > 0 ? parseInt(numberOfQuestion) : 10;
    // Create API string
    const API = buildTriviaURL(amount);

    // fetch API data
    const triviaData = await fetchTriviaData(amount);
    
    // Check if status code from API is not success
    if (triviaData.response_code != 0) {
      // throw error with repsonse code
      throw new Error(triviaData.response_code);
    }
    // Success
    data.message = "Trivia Retrieved"; // SUCCESS Message
    data.questions = triviaData.results; // Questions from response
  } catch (error) {
    // Check error message
    // Response codes in the cases, default is unknown error
    switch (error.message) {
      case "1":
        data.message = "No Results";
        status = 500;
        break;
      case "2":
        data.message = "Invalid Parameter";
        status = 500;
        break;
      case "3":
        data.message = "Token Not Found";
        status = 412;
        break;
      case "4":
        data.message = "No Session";
        status = 412;
        break;
      case "5":
        data.message = "Rate Limit";
        status = 429;
        res.set("Retry-After", "5");
        break;
      default:
        data.message = "An Unknown Error Occured";
        status = 500;
        break;
    }
  }
  // Return status with data object
  return res.status(status).json(data);
}

export { getTrivia };