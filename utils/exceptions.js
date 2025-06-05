class CustomException extends Error {
    constructor(message, type) {
        console.log("TYPE:", type);
        super(message);
        this.type = type;
        this.name = this.constructor.name;
    }
}

export class MissingInputException extends CustomException {
    static type = 'MISSING_INPUT';
    constructor(message) {
        super(message, MissingInputException.type);
    }
}

export class BadInputException extends CustomException {
    static type = 'BAD_INPUT';
    constructor(message) {
        super(message, BadInputException.type);
    }
}

export default {
    MissingInputException,
    BadInputException,
}