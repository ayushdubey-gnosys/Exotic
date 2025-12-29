/**
 * Formats a date to DD/MM/YYYY format
 * @param date - Date object or ISO string
 * @returns Formatted date string in DD/MM/YYYY format
 */
export function formatDateToDDMMYYYY(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Formats a date to "DD MMM YYYY" format (matching WarrantyCard3D)
 * @param date - Date object or ISO string
 * @returns Formatted date string in "01 Dec 2024" format
 */
export function formatDateToCardFormat(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  const day = String(d.getDate()).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();

  return `${day} ${month} ${year}`;
}
