// Configuración de la API
const API_URL = 'http://localhost:3000/api/posts';

// Variables globales
let currentPostId = null;
let allPosts = [];

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    loadPosts();
    setupEventListeners();
});

// Configurar listeners de eventos
function setupEventListeners() {
    // Botón para guardar post
    document.getElementById('savePostBtn').addEventListener('click', savePost);
    
    // Botón de búsqueda
    document.getElementById('searchBtn').addEventListener('click', searchPosts);
    
    // Enter en el campo de búsqueda
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchPosts();
        }
    });
    
    // Limpiar formulario al cerrar modal
    const createModal = document.getElementById('createPostModal');
    createModal.addEventListener('hidden.bs.modal', function () {
        resetForm();
    });
}

// Cargar todos los posts
async function loadPosts() {
    showLoading(true);
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.success) {
            allPosts = data.data;
            displayPosts(allPosts);
        } else {
            showAlert('Error al cargar los posts', 'danger');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('No se pudo conectar con el servidor', 'danger');
    } finally {
        showLoading(false);
    }
}

// Mostrar posts en la interfaz
function displayPosts(posts) {
    const container = document.getElementById('postsContainer');
    const emptyState = document.getElementById('emptyState');
    
    if (posts.length === 0) {
        container.innerHTML = '';
        emptyState.classList.remove('d-none');
        return;
    }
    
    emptyState.classList.add('d-none');
    
    container.innerHTML = posts.map(post => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100 shadow-sm hover-card">
                <div class="card-body">
                    <h5 class="card-title">${escapeHtml(post.title)}</h5>
                    <p class="card-text text-muted">
                        ${escapeHtml(post.content.substring(0, 100))}${post.content.length > 100 ? '...' : ''}
                    </p>
                    <div class="mb-2">
                        <small class="text-muted">
                            <i class="fas fa-user"></i> ${escapeHtml(post.author)}
                        </small>
                        <br>
                        <small class="text-muted">
                            <i class="fas fa-calendar"></i> ${formatDate(post.created_at)}
                        </small>
                    </div>
                </div>
                <div class="card-footer bg-transparent border-top-0">
                    <div class="btn-group w-100" role="group">
                        <button class="btn btn-sm btn-outline-primary" onclick="viewPost(${post.id})">
                            <i class="fas fa-eye"></i> Ver
                        </button>
                        <button class="btn btn-sm btn-outline-warning" onclick="editPost(${post.id})">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deletePost(${post.id})">
                            <i class="fas fa-trash"></i> Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Ver post completo
function viewPost(id) {
    const post = allPosts.find(p => p.id === id);
    if (post) {
        document.getElementById('viewPostTitle').textContent = post.title;
        document.getElementById('viewPostAuthor').textContent = post.author;
        document.getElementById('viewPostDate').textContent = formatDate(post.created_at);
        document.getElementById('viewPostContent').innerHTML = `<p>${escapeHtml(post.content).replace(/\n/g, '<br>')}</p>`;
        
        const modal = new bootstrap.Modal(document.getElementById('viewPostModal'));
        modal.show();
    }
}

// Editar post
function editPost(id) {
    const post = allPosts.find(p => p.id === id);
    if (post) {
        currentPostId = id;
        document.getElementById('postId').value = id;
        document.getElementById('postTitle').value = post.title;
        document.getElementById('postAuthor').value = post.author;
        document.getElementById('postContent').value = post.content;
        document.getElementById('modalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Post';
        
        const modal = new bootstrap.Modal(document.getElementById('createPostModal'));
        modal.show();
    }
}

// Guardar post (crear o actualizar)
async function savePost() {
    const title = document.getElementById('postTitle').value.trim();
    const author = document.getElementById('postAuthor').value.trim();
    const content = document.getElementById('postContent').value.trim();
    
    if (!title || !author || !content) {
        showAlert('Todos los campos son requeridos', 'warning');
        return;
    }
    
    const postData = { title, author, content };
    const isEditing = currentPostId !== null;
    
    try {
        const url = isEditing ? `${API_URL}/${currentPostId}` : API_URL;
        const method = isEditing ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showAlert(data.message, 'success');
            bootstrap.Modal.getInstance(document.getElementById('createPostModal')).hide();
            loadPosts();
        } else {
            showAlert(data.message, 'danger');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al guardar el post', 'danger');
    }
}

// Eliminar post
async function deletePost(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este post?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showAlert('Post eliminado exitosamente', 'success');
            loadPosts();
        } else {
            showAlert(data.message, 'danger');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al eliminar el post', 'danger');
    }
}

// Buscar posts
async function searchPosts() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    
    if (!searchTerm) {
        loadPosts();
        return;
    }
    
    showLoading(true);
    try {
        const response = await fetch(`${API_URL}/search?q=${encodeURIComponent(searchTerm)}`);
        const data = await response.json();
        
        if (data.success) {
            displayPosts(data.data);
            if (data.data.length === 0) {
                showAlert('No se encontraron resultados', 'info');
            }
        } else {
            showAlert('Error en la búsqueda', 'danger');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al buscar posts', 'danger');
    } finally {
        showLoading(false);
    }
}

// Resetear formulario
function resetForm() {
    currentPostId = null;
    document.getElementById('postForm').reset();
    document.getElementById('postId').value = '';
    document.getElementById('modalTitle').innerHTML = '<i class="fas fa-edit"></i> Crear Nuevo Post';
}

// Mostrar/ocultar spinner de carga
function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (show) {
        spinner.classList.remove('d-none');
    } else {
        spinner.classList.add('d-none');
    }
}

// Mostrar alertas
function showAlert(message, type) {
    const alertContainer = document.getElementById('alertContainer');
    const alertHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    alertContainer.innerHTML = alertHTML;
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        const alert = alertContainer.querySelector('.alert');
        if (alert) {
            alert.remove();
        }
    }, 5000);
}

// Formatear fecha
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Escapar HTML para prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}