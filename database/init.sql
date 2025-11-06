-- Crear tabla de posts
CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índice para búsquedas más rápidas
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- Insertar datos de ejemplo
INSERT INTO posts (title, content, author) VALUES
    ('Bienvenido al Blog', 'Este es el primer post de nuestro blog. Aquí compartiremos contenido interesante sobre tecnología y desarrollo.', 'Admin'),
    ('Introducción a Docker', 'Docker es una plataforma que permite empaquetar aplicaciones en contenedores. Los contenedores incluyen todo lo necesario para ejecutar la aplicación.', 'Juan Pérez'),
    ('Node.js y Express', 'Express es un framework minimalista para Node.js que facilita la creación de APIs REST de manera sencilla y eficiente.', 'María García');

-- Crear función para actualizar timestamp automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE
    ON posts FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();