// Fayl: backend/utils/ApiError.js
// Status kodu olan xəta: throw new ApiError(404, 'Tapılmadı')
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
module.exports = ApiError;