import { deleteData, getOne } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    const userId = getRouterParam(event, 'id')

    if (!userId || isNaN(userId)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid user ID'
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

    // Delete user
    const result = await deleteData('users', 'id = ?', [userId])

    if (result.affectedRows === 0) {
      throw createError({
        statusCode: 404,
        statusMessage: 'User not found or already deleted'
      })
    }

    return {
      success: true,
      message: 'User deleted successfully',
      data: existingUser
    }
  } catch (error) {
    if (error.statusCode) {
      throw error
    }

    console.error('Error deleting user:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to delete user'
    })
  }
})