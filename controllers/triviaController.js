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
    },
    formatErrorResponse: (errorCode) => {
        const errorInfo = TriviaGateway.translateError(errorCode);
        return {
            message: errorInfo.message,
            status: errorInfo.status
        };
    },
    formatSuccessResponse: (triviaData) => {
        return {
            message: "Trivia Retrieved",
            questions: triviaData.results
        };
    }
};

const validateQuestionAmount = (numberOfQuestion) => {
    const parsed = parseInt(numberOfQuestion);
    return parsed > 0 ? parsed : 10;
};

const getTrivia = async (req, res) => {
  let status = 200;
  let data = {};

  try {
    const { numberOfQuestion } = req.query;
    const amount = validateQuestionAmount(numberOfQuestion);

    const triviaData = await TriviaConnection.fetchData(amount);
    
    if (TriviaGateway.hasError(triviaData)) {
        throw new Error(triviaData.response_code);
    }

    data = TriviaGateway.formatSuccessResponse(triviaData);

  } catch (error) {
    const errorResponse = TriviaGateway.formatErrorResponse(error.message);
    data.message = errorResponse.message;
    status = errorResponse.status;
    if (errorResponse.status === 429) {
        res.set("Retry-After", "5");
    }
  }
  return res.status(status).json(data);
}

export { getTrivia };