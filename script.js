// Estado de la aplicación
let reactions = {
    like: 0,
    laugh: 0,
    surprise: 0
};

let comments = [];

// Elementos del DOM
const likeCounter = document.getElementById('like-counter');
const laughCounter = document.getElementById('laugh-counter');
const surpriseCounter = document.getElementById('surprise-counter');
const commentInput = document.getElementById('comment-input');
const commentsList = document.getElementById('comments-list');
const errorMessage = document.getElementById('error-message');

// Función para manejar las reacciones
function handleReaction(type) {
    // Incrementar el contador
    reactions[type]++;
    
    // Actualizar el contador en el DOM
    updateReactionCounter(type);
    
    // Agregar efecto visual
    addReactionEffect(type);
    
    // Guardar en localStorage
    saveReactions();
}

// Función para actualizar el contador de reacciones
function updateReactionCounter(type) {
    const counterElement = document.getElementById(`${type}-counter`);
    if (counterElement) {
        counterElement.textContent = reactions[type];
        
        // Agregar animación de contador
        counterElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Función para agregar efecto visual a las reacciones
function addReactionEffect(type) {
    const button = document.querySelector(`.${type}-btn`);
    if (button) {
        // Agregar clase de animación
        button.classList.add('reaction-active');
        
        // Remover la clase después de la animación
        setTimeout(() => {
            button.classList.remove('reaction-active');
        }, 300);
    }
}

// Función para agregar comentarios
function addComment() {
    const commentText = commentInput.value.trim();
    
    // Validar el comentario
    if (!commentText) {
        showError('Por favor, escribe un comentario');
        return;
    }
    
    if (commentText.length > 40) {
        showError('El comentario no puede tener más de 40 caracteres');
        return;
    }
    
    // Crear el comentario
    const comment = {
        id: Date.now(),
        text: commentText,
        author: 'Usuario React',
        timestamp: new Date(),
        timeAgo: 'Ahora mismo'
    };
    
    // Agregar a la lista
    comments.unshift(comment);
    
    // Limpiar el input
    commentInput.value = '';
    
    // Ocultar mensaje de error
    hideError();
    
    // Renderizar comentarios
    renderComments();
    
    // Guardar en localStorage
    saveComments();
    
    // Agregar efecto de éxito
    showSuccessMessage('¡Comentario agregado!');
}

// Función para renderizar comentarios
function renderComments() {
    if (comments.length === 0) {
        commentsList.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">No hay comentarios aún. ¡Sé el primero en comentar!</p>';
        return;
    }
    
    commentsList.innerHTML = comments.map(comment => `
        <div class="comment" data-id="${comment.id}">
            <div class="comment-header">
                <span class="comment-author">${comment.author}</span>
                <span class="comment-time">${comment.timeAgo}</span>
            </div>
            <div class="comment-text">${comment.text}</div>
        </div>
    `).join('');
}

// Función para mostrar mensaje de error
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    
    // Agregar efecto de shake
    errorMessage.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        errorMessage.style.animation = '';
    }, 500);
}

// Función para ocultar mensaje de error
function hideError() {
    errorMessage.style.display = 'none';
    errorMessage.textContent = '';
}

// Función para mostrar mensaje de éxito
function showSuccessMessage(message) {
    // Crear elemento temporal de éxito
    const successElement = document.createElement('div');
    successElement.textContent = message;
    successElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(successElement);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        successElement.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(successElement);
        }, 300);
    }, 3000);
}

// Función para calcular tiempo transcurrido
function getTimeAgo(timestamp) {
    const now = new Date();
    const diff = now - timestamp;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Ahora mismo';
    if (minutes < 60) return `Hace ${minutes} minuto${minutes > 1 ? 's' : ''}`;
    if (hours < 24) return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
    return `Hace ${days} día${days > 1 ? 's' : ''}`;
}

// Función para actualizar timestamps de comentarios
function updateCommentTimestamps() {
    comments.forEach(comment => {
        comment.timeAgo = getTimeAgo(comment.timestamp);
    });
    renderComments();
}

// Función para guardar reacciones en localStorage
function saveReactions() {
    localStorage.setItem('reactbook-reactions', JSON.stringify(reactions));
}

// Función para cargar reacciones desde localStorage
function loadReactions() {
    const saved = localStorage.getItem('reactbook-reactions');
    if (saved) {
        reactions = JSON.parse(saved);
        updateReactionCounter('like');
        updateReactionCounter('laugh');
        updateReactionCounter('surprise');
    }
}

// Función para guardar comentarios en localStorage
function saveComments() {
    localStorage.setItem('reactbook-comments', JSON.stringify(comments));
}

// Función para cargar comentarios desde localStorage
function loadComments() {
    const saved = localStorage.getItem('reactbook-comments');
    if (saved) {
        comments = JSON.parse(saved);
        // Convertir timestamps de string a Date
        comments.forEach(comment => {
            comment.timestamp = new Date(comment.timestamp);
        });
        renderComments();
    }
}

// Función para manejar la tecla Enter en el input
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addComment();
    }
}

// Función para agregar animaciones CSS adicionales
function addCustomAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .reaction-active {
            animation: pulse 0.3s ease;
        }
        
        .reaction-btn:hover .emoji {
            transform: scale(1.1);
        }
    `;
    document.head.appendChild(style);
}

// Función de inicialización
function init() {
    // Agregar animaciones personalizadas
    addCustomAnimations();
    
    // Cargar datos guardados
    loadReactions();
    loadComments();
    
    // Agregar event listeners
    commentInput.addEventListener('keypress', handleKeyPress);
    
    // Actualizar timestamps cada minuto
    setInterval(updateCommentTimestamps, 60000);
    
    // Agregar efecto de carga inicial
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('🚀 Reactbook inicializado correctamente!');
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);

// Función para resetear la aplicación (útil para testing)
function resetApp() {
    if (confirm('¿Estás seguro de que quieres resetear la aplicación? Se perderán todos los datos.')) {
        reactions = { like: 0, laugh: 0, surprise: 0 };
        comments = [];
        localStorage.removeItem('reactbook-reactions');
        localStorage.removeItem('reactbook-comments');
        
        updateReactionCounter('like');
        updateReactionCounter('laugh');
        updateReactionCounter('surprise');
        renderComments();
        hideError();
        
        showSuccessMessage('¡Aplicación reseteada!');
    }
}

// Agregar función de reset al objeto global (útil para debugging)
window.resetReactbook = resetApp;
