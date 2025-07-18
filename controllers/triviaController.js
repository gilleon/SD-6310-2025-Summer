const TriviaConnection = {
    buildURL: (amount) => {
        return `https://opentdb.com/api.php?amount=${amount}`;
    },
    
    fetchData: async (amount) => {
        const url = TriviaConnection.buildURL(amount);
        const response = await fetch(url);
        return await response.json();
    }
};

const TriviaGateway = {
    hasError: (triviaData) => {
        return triviaData.response_code !== 0;
    },
    
    translateError: (errorCode) => {
        switch (errorCode) {
            case "1":
                return { message: "No Results", status: 500 };
            case "2":
                return { message: "Invalid Parameter", status: 500 };
            case "3":
                return { message: "Token Not Found", status: 412 };
            case "4":
                return { message: "No Session", status: 412 };
            case "5":
                return { message: "Rate Limit", status: 429 };
            default:
                return { message: "An Unknown Error Occured", status: 500 };
        }
    }
};

const getTrivia = async (req, res) => {
    // Set initial status to 200
  let status = 200;
  let data = {}; // Empty data for JSON res

  try {
    // Get number of questions from query if exists
    const { numberOfQuestion } = req.query;
    // Parse query if invalid or non existent assume 10
    const amount = parseInt(numberOfQuestion) > 0 ? parseInt(numberOfQuestion) : 10;

    // fetch API data
    const triviaData = await TriviaConnection.fetchData(amount);
    
    // Check if status code from API is not success
    if (TriviaGateway.hasError(triviaData)) {
        throw new Error(triviaData.response_code);
    }

    // Success
    data.message = "Trivia Retrieved"; // SUCCESS Message
    data.questions = triviaData.results; // Questions from response
  } catch (error) {
    const errorInfo = TriviaGateway.translateError(error.message);
    data.message = errorInfo.message;
    status = errorInfo.status;
    if (errorInfo.status === 429) {
        res.set("Retry-After", "5");
    }
  }
  // Return status with data object
  return res.status(status).json(data);
}

export { getTrivia };