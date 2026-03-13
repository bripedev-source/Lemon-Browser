/**
 * Convierte un color hexadecimal a RGB
 * @param {string} hex - Color en formato hexadecimal
 * @returns {Object|null} Objeto con propiedades r, g, b o null si no es válido
 */
function hexToRgb(hex) {
    if (!hex) return null;
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

module.exports = {
    hexToRgb
};
