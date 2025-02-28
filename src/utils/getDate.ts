function getRealTime(): string {
  const date = new Date();
  const day = date.getDay().toString();
  const month = date.getMonth().toString();
  const year = date.getFullYear().toString();
  const hour = date.getHours().toString();
  const minutes = date.getMinutes().toString();
  const seconds = date.getSeconds().toString();

  return `${day}/${month}/${year}-${hour}:${minutes}:${seconds}`;
}

export default getRealTime;
