export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Internal Server Error'

  // 1. MongoDB invalid ObjectId (jaise /api/message/12345)
  if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid ID format'
  }

  // 2. MongoDB duplicate key (jaise email already registered)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'Field'
    statusCode = 409
    message = `${field} already exists`
  }

  // 3. JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid token'
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Session expired, please login again'
  }

  // 4. Multer file size limit (kal DP upload mein kaam aayega)
  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 400
    message = 'File is too large'
  }

  // Dev mein poora stack terminal pe print karo; production mein clean rakho
  if (process.env.NODE_ENV !== 'production') {
  
  }

  return res.status(statusCode).json({
    success: false,
    message,
  })
}