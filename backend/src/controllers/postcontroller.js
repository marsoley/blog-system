const Post = require('../models/Post');

// Obtener todos los posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    console.error('Error al obtener posts:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los posts',
      error: error.message
    });
  }
};

// Obtener un post específico
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post no encontrado'
      });
    }

    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Error al obtener post:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el post',
      error: error.message
    });
  }
};

// Crear un nuevo post
exports.createPost = async (req, res) => {
  try {
    const { title, content, author } = req.body;

    // Validación básica
    if (!title || !content || !author) {
      return res.status(400).json({
        success: false,
        message: 'Título, contenido y autor son requeridos'
      });
    }

    const newPost = await Post.create({ title, content, author });
    
    res.status(201).json({
      success: true,
      message: 'Post creado exitosamente',
      data: newPost
    });
  } catch (error) {
    console.error('Error al crear post:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear el post',
      error: error.message
    });
  }
};

// Actualizar un post
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, author } = req.body;

    // Validación básica
    if (!title || !content || !author) {
      return res.status(400).json({
        success: false,
        message: 'Título, contenido y autor son requeridos'
      });
    }

    const updatedPost = await Post.update(id, { title, content, author });
    
    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: 'Post no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Post actualizado exitosamente',
      data: updatedPost
    });
  } catch (error) {
    console.error('Error al actualizar post:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el post',
      error: error.message
    });
  }
};

// Eliminar un post
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await Post.delete(id);
    
    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: 'Post no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Post eliminado exitosamente',
      data: deletedPost
    });
  } catch (error) {
    console.error('Error al eliminar post:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el post',
      error: error.message
    });
  }
};

// Buscar posts
exports.searchPosts = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Parámetro de búsqueda "q" es requerido'
      });
    }

    const posts = await Post.search(q);
    
    res.json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    console.error('Error al buscar posts:', error);
    res.status(500).json({
      success: false,
      message: 'Error al buscar posts',
      error: error.message
    });
  }
};