
const { createClient } = require('@supabase/supabase-js');

async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Authentication required'
      });
    }

    const token = authHeader.split(' ')[1];

    // Verify the user's JWT with Supabase
    const userClient = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_PUBLISHABLE_KEY,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`
          }
        },
        auth: {
          persistSession: false,
          autoRefreshToken: false
        }
      }
    );

    const {
      data: { user },
      error
    } = await userClient.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        message: 'Invalid or expired token'
      });
    }

    // Attach authenticated user and scoped DB client
    req.user = user;
    req.supabase = userClient;

    next();

  } catch (error) {
    return res.status(500).json({
      message: 'Authentication failed'
    });
  }
}

module.exports = authenticate;
