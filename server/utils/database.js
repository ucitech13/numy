import mysql from 'mysql2/promise'

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || '',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
}

// Create connection pool
const pool = mysql.createPool(dbConfig)

// Helper function to execute queries
export async function executeQuery(query, params = []) {
  try {
    const [rows] = await pool.execute(query, params)
    return rows
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

// Helper function to get single record
export async function getOne(query, params = []) {
  const rows = await executeQuery(query, params)
  return rows[0] || null
}

// Helper function to get multiple records
export async function getMany(query, params = []) {
  return await executeQuery(query, params)
}

// Helper function to insert data
export async function insertData(table, data) {
  const keys = Object.keys(data)
  const values = Object.values(data)
  const placeholders = keys.map(() => '?').join(', ')
  
  const query = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`
  const result = await executeQuery(query, values)
  return result
}

// Helper function to update data
export async function updateData(table, data, whereClause, whereParams = []) {
  const keys = Object.keys(data)
  const values = Object.values(data)
  const setClause = keys.map(key => `${key} = ?`).join(', ')
  
  const query = `UPDATE ${table} SET ${setClause} WHERE ${whereClause}`
  const result = await executeQuery(query, [...values, ...whereParams])
  return result
}

// Helper function to delete data
export async function deleteData(table, whereClause, whereParams = []) {
  const query = `DELETE FROM ${table} WHERE ${whereClause}`
  const result = await executeQuery(query, whereParams)
  return result
}