export function notFound(req, res) {
  res.status(404).json({ error: "Not found." });
}

// eslint-disable-next-line no-unused-vars -- Express needs the 4-arg signature.
export function errorHandler(err, req, res, next) {
  // Duplicate key on a unique index (e.g. mobile/email already taken).
  if (err && err.code === 11000) {
    return res.status(409).json({ error: "That account already exists." });
  }

  console.error("[error]", err);
  res.status(err.status || 500).json({ error: "Something went wrong. Please try again." });
}
