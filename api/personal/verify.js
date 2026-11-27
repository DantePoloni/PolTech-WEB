export default async function handler(req, res) {
  // Vercel parsea automáticamente las cookies en req.cookies
  const sessionCookie = req.cookies?.poltech_session;

  if (sessionCookie === process.env.PERSONAL_SECRET_KEY) {
    return res.status(200).json({ valid: true });
  }

  return res.status(401).json({ valid: false });
}