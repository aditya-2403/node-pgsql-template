const { constants } = require("../constants");

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  switch (statusCode) {

    case constants.VALIDATION_ERROR:
      res.json({
        statusCode: statusCode,
        title: "Validation Error",
        message: err.message,
        // stackTrace: err.stack,
      });
      break;

    case constants.NOT_FOUND:
      res.json({
        statusCode: statusCode,
        title: "Not Found",
        message: err.message,
        // stackTrace: err.stack,
      });

    case constants.UNAUTHORIZED:
      res.json({
        statusCode: statusCode,
        title: "Unauthorized",
        message: err.message,
        // stackTrace: err.stack,
      });

    case constants.FORBIDDEN:
      res.json({
        statusCode: statusCode,
        title: "Forbidden",
        message: err.message,
        // stackTrace: err.stack,
      });

      case constants.SERVER_ERROR:
      res.json({
        statusCode: statusCode,
        title: "Internal Server Error",
        message: err.message,
        // stackTrace: err.stack,
      });
    default:
      console.log("No error all good")
      break;
  }
};

module.exports = { errorHandler };
