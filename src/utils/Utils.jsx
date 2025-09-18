export const Capitalize = (str) => {
  if (!str) return "";
  return str
    .split(" ") // hatiin kada space
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // gawing capital first letter
    .join(" "); // ibalik ulit as string
};
