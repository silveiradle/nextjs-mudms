export function formatDateTime(isoString: string): string {
  if (!isoString) return "Data inválida"; 

  const date = new Date(isoString);

  if (isNaN(date.getTime())) return "Data inválida"; 

  const pad = (num: number) => num.toString().padStart(2, "0");

  return `${pad(date.getUTCDate())}/${pad(date.getUTCMonth() + 1)}/${date.getUTCFullYear()} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
}
