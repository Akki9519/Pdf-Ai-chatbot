function errorHandler(error, _request, response, _next) {
  console.error(error)
  if (error.code === 'LIMIT_FILE_SIZE') {
    return response.status(413).json({ error: 'PDFs must be smaller than 20 MB.' })
  }
  if (error?.status === 503 || /high demand|try again later/i.test(String(error?.message || ''))) {
    return response.status(503).json({ error: 'Gemini is busy right now. Please try again in a moment.' })
  }
  if (/API[_ ]?key|API_KEY_INVALID|invalid.*key/i.test(String(error?.message || ''))) {
    return response.status(401).json({ error: 'AI API key is invalid. Check GEMINI_API_KEY in server/.env.' })
  }
  return response.status(500).json({ error: 'Unexpected server error.' })
}

module.exports = { errorHandler }
