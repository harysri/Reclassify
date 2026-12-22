import { Download } from "lucide-react";
import { downloadCSV } from "../utils/csv";

// Button that downloads the given rows as a CSV file.
// `columns` is an array of { header, accessor(row) }.
const ExportCsvButton = ({ filename, columns, rows }) => {
  const count = rows?.length ?? 0;

  return (
    <button
      type="button"
      onClick={() => downloadCSV(filename, columns, rows)}
      disabled={count === 0}
      title={count === 0 ? "No rows to export" : `Download ${count} rows as CSV`}
      className="inline-flex items-center gap-2 px-4 py-3 bg-white text-emerald-950 font-bold uppercase text-sm border-4 border-emerald-950 shadow-[3px_3px_0px_rgba(6,78,59,1)] hover:shadow-[1px_1px_0px_rgba(6,78,59,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-[3px_3px_0px_rgba(6,78,59,1)] disabled:hover:translate-x-0 disabled:hover:translate-y-0"
    >
      <Download className="w-4 h-4" />
      Export CSV
    </button>
  );
};

export default ExportCsvButton;
