import { getOne } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { name, email, position, salary } = body

    // Validation
    if (!name || !email) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Name and email are required'
      })
    }

    // Check if email already exists
    const existingUser = await getOne('SELECT id FROM users WHERE email = ?', [email])
    if (existingUser) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Email already exists'
      })
    }

    // Prepare data for insertion
    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      position: position?.trim() || null,
      salary: salary ? parseFloat(salary) : null
    }

    // Insert user
    const result = await insertData('users', userData)

    // Get the created user
    const newUser = await getOne('SELECT * FROM users WHERE id = ?', [result.insertId])

    return {
      success: true,
      message: 'User created successfully',
      data: newUser
    }
  } catch (error) {
    if (error.statusCode) {
      throw error
    }

    console.error('Error creating user:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create user'
    })
  }
})