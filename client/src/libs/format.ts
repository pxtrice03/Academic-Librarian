/**
 * Formats an ISO date as dd/mm/yyyy
 * @params iso - ISO date string from the API
 * @returns short date
 */
export const formatDate = (iso: string): string => new Date(iso).toLocaleDateString();
