
export default function errorMiddleware(err, req, res, next) {
  console.error('Erreur API :', err.message);

  const statusCode = err.statusCode || 400;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Une erreur interne est survenue.'
  });
}
