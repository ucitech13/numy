import { updateData, getOne } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    const userId = getRouterParam(event, 'id')
    const body = await readBody(event)
    const { name, email, position, salary } = body

    if (!userId || isNaN(userId)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid user ID'
      })
    }

    // Validation
    if (!name || !email) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Name and email are required'
      })
    }

    // Check if user exists
    const existingUser = await getOne('SELECT * FROM users WHERE id = ?', [userId])
    if (!existingUser) {
      throw createError({
        statusCode: 404,
        statusMessage: 'User not found'
      })
    }

    // Check if email is taken by another user
    const emailCheck = await getOne('SELECT id FROM users WHERE email = ? AND id != ?', [email, userId])
    if (emailCheck) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Email already exists'
      })
    }

    // Prepare data for update
    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      position: position?.trim() || null,
      salary: salary ? parseFloat(salary) : null
    }

    // Update user
    await updateData('users', userData, 'id = ?', [userId])

    // Get updated user
    const updatedUser = await getOne('SELECT * FROM users WHERE id = ?', [userId])

    return {
      success: true,
      message: 'User updated successfully',
      data: updatedUser
    }
  } catch (error) {
    if (error.statusCode) {
      throw error
    }

    console.error('Error updating user:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to update user'
    })
  }
})