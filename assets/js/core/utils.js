export function escapeHtml(value = "") {
  const node = document.createElement("span");
  node.textContent = String(value);
  return node.innerHTML;
}
export function whatsappUrl(message = "") {
  const phone = "94717962060";
  return `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
export function emailUrl(subject = "", body = "") {
  return `mailto:esleshanip@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
export function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat(document.documentElement.lang === "si" ? "si-LK" : "en-LK", { dateStyle: "medium" }).format(new Date(value));
}
