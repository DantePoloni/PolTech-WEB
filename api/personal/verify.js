import { isAuthenticated } from '../../lib/auth.js'

export default async function handler(req, res) {
  if (isAuthenticated(req)) {
    return res.status(200).json({ valid: true })
  }

  return res.status(401).json({ valid: false })
}
