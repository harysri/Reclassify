// Turn one value into a safe CSV cell.
// Values with a comma, quote or newline are wrapped in quotes; inner quotes are doubled.
const escapeCell = (value) => {
  if (value === null || value === undefined) return "";
  const text = String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
};

// Trigger a browser download of `rows` as a CSV file.
// `columns` is an array of { header, accessor(row) }.
export function downloadCSV(filename, columns, rows) {
  if (!rows || rows.length === 0) return;

  const header = columns.map((column) => escapeCell(column.header)).join(",");
  const lines = rows.map((row) =>
    columns.map((column) => escapeCell(column.accessor(row))).join(","),
  );

  // The BOM makes Excel read the file as UTF-8.
  const csv = "\uFEFF" + [header, ...lines].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
