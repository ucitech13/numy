import { getMany } from '../utils/database'

export default defineEventHandler(async (event) => {
  try {
    // Get query parameters
    const query = getQuery(event)
    const { search, position, limit = 10, offset = 0 } = query

    let sql = 'SELECT * FROM users WHERE 1=1'
    let params = []

    // Add search filter
    if (search) {
      sql += ' AND (name LIKE ? OR email LIKE ?)'
      params.push(`%${search}%`, `%${search}%`)
    }

    // Add position filter
    if (position) {
      sql += ' AND position = ?'
      params.push(position)
    }

    // Add ordering and pagination
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
    params.push(parseInt(limit), parseInt(offset))

    const users = await getMany(sql, params)

    // Get total count for pagination
    let countSql = 'SELECT COUNT(*) as total FROM users WHERE 1=1'
    let countParams = []

    if (search) {
      countSql += ' AND (name LIKE ? OR email LIKE ?)'
      countParams.push(`%${search}%`, `%${search}%`)
    }

    if (position) {
      countSql += ' AND position = ?'
      countParams.push(position)
    }

    console.log('Executing count queryXX:', sql, params)
    const [{ total }] = await getMany(countSql, countParams)

    return {
      success: true,
      data: users,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: (parseInt(offset) + parseInt(limit)) < total
      }
    }
  } catch (error) {
    console.error('Error fetching users:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch users'
    })
  }
})