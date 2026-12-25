import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { User } from '../models/User.js';

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: `${process.env.BACKEND_URL || 'http://localhost:3000'}/api/auth/google/callback`
},
async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if user already exists with this Google ID
    let user = await User.findOne({ googleId: profile.id });

    if (user) {
      return done(null, user);
    }

    // Check if a user exists with the same email (registered manually before)
    user = await User.findOne({ email: profile.emails[0].value });

    if (user) {
      // Link Google ID to their existing account
      user.googleId = profile.id;
      if (!user.avatar) user.avatar = profile.photos[0]?.value;
      await user.save();
      return done(null, user);
    }

    // Brand new user — create account
    user = await User.create({
      googleId: profile.id,
      name: profile.displayName,
      email: profile.emails[0].value,
      avatar: profile.photos[0]?.value,
      password: null   // Google users have no password
    });

    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));

export default passport;
