import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase URL or Anon Key is not defined in environment variables for auth middleware.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const { data: user, error } = await supabase.auth.getUser(token);

      if (error || !user) {
        console.error('JWT verification error:', error ? error.message : 'No user found for token.');
        return res.status(401).json({ message: 'Not authorized, token failed' });
      }

      req.user = user.user;
      next();
    } catch (error) {
      console.error('Error in authentication middleware:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export { protect };
