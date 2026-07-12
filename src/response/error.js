function error(message = "Something went wrong", statusCode = 500, errors = null) {
    return {
        success: false,
        statusCode,
        message,
        errors,
        timestamp: new Date().toISOString()
    };
}

module.exports = error;