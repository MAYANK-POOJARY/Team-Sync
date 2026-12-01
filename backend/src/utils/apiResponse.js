const apiResponse = (statusCode, message, data = null) => ({
  statusCode,
  success: statusCode < 400,
  message,
  data,
});

export default apiResponse;