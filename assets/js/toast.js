"use strict";

/**
 * Módulo Toast
 * Maneja notificaciones flotantes
 */

const Toast = {
    stack: null,

    init() {
        this.stack = document.querySelector("[data-js='toast-stack']");
        if (!this.stack) {
            console.warn("[toast] No se encontró el contenedor de toasts.");
        }
    },

    /**
     * Muestra un toast
     * @param {string} message - Mensaje a mostrar
     * @param {string} variant - 'success' | 'error' | 'info'
     */
    show(message, variant = "info") {
        if (!this.stack) this.init();
        if (!this.stack) return;

        const toast = document.createElement("div");
        toast.className = `toast toast--${variant}`;
        toast.setAttribute("role", "status");
        toast.innerHTML = `
      <span class="toast__icon">${this._getIcon(variant)}</span>
      <span class="toast__message">${message}</span>
    `;

        this.stack.appendChild(toast);

        // Animación de entrada
        requestAnimationFrame(() => {
            toast.classList.add("toast--visible");
        });

        // Eliminación automática
        setTimeout(() => {
            toast.classList.remove("toast--visible");
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    },

    _getIcon(variant) {
        switch (variant) {
            case "success": return "✅";
            case "error": return "❌";
            case "info": default: return "ℹ️";
        }
    }
};

// Exponer globalmente para uso simple
window.Toast = Toast;
