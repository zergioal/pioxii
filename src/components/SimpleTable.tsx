type Column<T> = {
  key: keyof T;
  header: string;
  className?: string;
};

export default function SimpleTable<T extends Record<string, any>>({
  columns,
  rows,
  caption,
}: {
  columns: Column<T>[];
  rows: T[];
  caption?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <table className="w-full border-collapse bg-white text-sm">
        {caption && (
          <caption className="bg-slate-50 px-4 py-3 text-left text-xs font-semibold text-slate-600">
            {caption}
          </caption>
        )}

        <thead className="bg-slate-50">
          <tr>
            {columns.map((c) => (
              <th
                key={String(c.key)}
                className={`px-4 py-3 text-left text-xs font-semibold text-slate-600 ${
                  c.className ?? ""
                }`}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="border-t border-slate-200">
              {columns.map((c) => (
                <td
                  key={String(c.key)}
                  className={`px-4 py-3 text-slate-800 ${c.className ?? ""}`}
                >
                  {String(row[c.key])}
                </td>
              ))}
            </tr>
          ))}

          {rows.length === 0 && (
            <tr className="border-t border-slate-200">
              <td
                colSpan={columns.length}
                className="px-4 py-6 text-center text-sm text-slate-500"
              >
                Sin datos (mock).
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
