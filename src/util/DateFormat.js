function formatDate(dateString) {
  if (!dateString) return '';
  const options = { month: "short", day: "numeric", year: "numeric" };
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return String(dateString);
  return date.toLocaleDateString("en-US", options);
}

export {
  formatDate
}