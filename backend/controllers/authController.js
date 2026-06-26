/* ================================================================
   controllers/authController.js
   Handles student registration and login via Supabase Auth.
   Returns a signed JWT on success so the frontend can store it
   and include it in future API requests.
   ================================================================ */

'use strict';

const jwt      = require('jsonwebtoken');
const Joi      = require('joi');
const supabase = require('../config/db');

/* ── Validation schemas ────────────────────────────────────── */
const signupSchema = Joi.object({
  email:        Joi.string().email().required(),
  password:     Joi.string().min(8).required(),
  firstName:    Joi.string().min(2).required(),
  lastName:     Joi.string().min(2).required(),
  studentNo:    Joi.string().required(),
  contactNumber:Joi.string().optional()
});

const loginSchema = Joi.object({
  email:    Joi.string().email().required(),
  password: Joi.string().required(),
  role:     Joi.string().valid('Student', 'Admin').default('Student')
});

/* ── Helper: sign a JWT ────────────────────────────────────── */
function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });
}

/* ================================================================
   POST /api/auth/signup
   Creates a Supabase Auth user then inserts a row into `students`.
   ================================================================ */
async function signup(req, res, next) {
  try {
    // 1. Validate request body
    const { error, value } = signupSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password, firstName, lastName, studentNo, contactNumber } = value;

    // 2. Create auth user in Supabase
    const { data: authData, error: authErr } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    });
    if (authErr) return res.status(400).json({ error: authErr.message });

    const userId = authData.user.id;

    // 3. Insert student profile into `students` table
    const { error: dbErr } = await supabase.from('students').insert({
      student_id:     userId,
      email,
      first_name:     firstName,
      last_name:      lastName,
      student_number: studentNo,
      contact_number: contactNumber || null,
      role:           'Student'
    });

    if (dbErr) {
      // Roll back auth user if profile insert fails
      await supabase.auth.admin.deleteUser(userId);
      return res.status(500).json({ error: 'Profile creation failed: ' + dbErr.message });
    }

    // 4. Return JWT
    const token = signToken({ userId, email, role: 'Student' });
    return res.status(201).json({ message: 'Account created', token });

  } catch (err) {
    next(err);
  }
}

/* ================================================================
   POST /api/auth/login
   Validates credentials via Supabase Auth, checks role, returns JWT.
   ================================================================ */
async function login(req, res, next) {
  try {
    // 1. Validate
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password, role } = value;

    // 2. Authenticate with Supabase
    const { data: authData, error: authErr } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (authErr) return res.status(401).json({ error: 'Invalid email or password.' });

    const userId = authData.user.id;

    // 3. Fetch student profile to verify role
    const { data: student, error: stuErr } = await supabase
      .from('students')
      .select('first_name, last_name, role')
      .eq('student_id', userId)
      .single();

    if (stuErr || !student) return res.status(404).json({ error: 'User profile not found.' });
    if (student.role !== role)  return res.status(403).json({ error: `You are not registered as ${role}.` });

    // 4. Sign and return JWT
    const token = signToken({ userId, email, role: student.role });
    return res.json({
      message: 'Login successful',
      token,
      user: {
        firstName: student.first_name,
        lastName:  student.last_name,
        role:      student.role
      }
    });

  } catch (err) {
    next(err);
  }
}

module.exports = { signup, login };
