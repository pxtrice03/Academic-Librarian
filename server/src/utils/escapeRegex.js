/**
 * Escapes regex special characters, so user input is search as plain text
 * @param {string} text - raw  use input
 * @returns {string} safe text to embed in a RegExp
 */
const escapeRegex = (text) => text.replace(/[.*+?^{}()|[\]\\]/g, "\\$&");

export default escapeRegex;
