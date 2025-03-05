export function getRelativeDate(dateString: string): string {
  // Converte a string "DD/MM/YYYY HH:mm:ss" para um objeto Date
  const parts = dateString.split(" ");
  if (parts.length !== 2) return "Data inválida";

  const [datePart, timePart] = parts;
  const [day, month, year] = datePart.split("/").map(Number);
  const [hours, minutes, seconds] = timePart.split(":").map(Number);

  // Criando um objeto Date no fuso horário UTC
  const date = new Date(
    Date.UTC(year, month - 1, day, hours, minutes, seconds)
  );

  if (isNaN(date.getTime())) return "Data inválida"; // Verifica se a data foi criada corretamente

  // Obtendo a data de hoje no mesmo formato
  const today = new Date();
  const todayDay = today.getUTCDate();
  const todayMonth = today.getUTCMonth();
  const todayYear = today.getUTCFullYear();

  // Verifica "Hoje"
  if (
    date.getUTCDate() === todayDay &&
    date.getUTCMonth() === todayMonth &&
    date.getUTCFullYear() === todayYear
  ) {
    return "Hoje";
  }

  // Verifica "Ontem"
  if (
    date.getUTCDate() === todayDay - 1 &&
    date.getUTCMonth() === todayMonth &&
    date.getUTCFullYear() === todayYear
  ) {
    return "Ontem";
  }

  // Verifica "Antes de Ontem"
  if (
    date.getUTCDate() === todayDay - 2 &&
    date.getUTCMonth() === todayMonth &&
    date.getUTCFullYear() === todayYear
  ) {
    return "Antes de ontem";
  }

  // Verifica se é "Essa semana" (últimos 7 dias)
  const oneWeekAgo = new Date();
  oneWeekAgo.setUTCDate(todayDay - 7);
  if (
    date >= oneWeekAgo &&
    date.getUTCMonth() === todayMonth &&
    date.getUTCFullYear() === todayYear
  ) {
    return "Essa semana";
  }

  // Verifica se é "Esse mês"
  if (
    date.getUTCMonth() === todayMonth &&
    date.getUTCFullYear() === todayYear
  ) {
    return "Esse mês";
  }

  return "Outro período";
}
