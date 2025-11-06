const { pool } = require('../config/database');

class Post {
  // Obtener todos los posts
  static async findAll() {
    const query = 'SELECT * FROM posts ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  // Obtener un post por ID
  static async findById(id) {
    const query = 'SELECT * FROM posts WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Crear un nuevo post
  static async create(postData) {
    const { title, content, author } = postData;
    const query = `
      INSERT INTO posts (title, content, author)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const result = await pool.query(query, [title, content, author]);
    return result.rows[0];
  }

  // Actualizar un post existente
  static async update(id, postData) {
    const { title, content, author } = postData;
    const query = `
      UPDATE posts
      SET title = $1, content = $2, author = $3, updated_at = CURRENT_TIMESTAMP
      WHERE id = $4
      RETURNING *
    `;
    const result = await pool.query(query, [title, content, author, id]);
    return result.rows[0];
  }

  // Eliminar un post
  static async delete(id) {
    const query = 'DELETE FROM posts WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Buscar posts por título
  static async search(searchTerm) {
    const query = `
      SELECT * FROM posts
      WHERE title ILIKE $1 OR content ILIKE $1
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query, [`%${searchTerm}%`]);
    return result.rows;
  }
}

module.exports = Post;