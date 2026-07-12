function success(data = null, message = "Success", statusCode = 200) {
    return {
        success: true,
        statusCode,
        message,
        data,
        timestamp: new Date().toISOString()
    };
}

module.exports = success;