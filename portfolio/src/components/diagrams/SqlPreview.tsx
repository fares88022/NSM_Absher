/**
 * Stylised query preview. Everything below is fictional sample data written
 * for this page — no real schema, account, subscriber or customer records.
 */

const query = [
  { text: "SELECT", cls: "text-accent" },
  {
    text: "  a.account_ref, i.invoice_month, i.charged_total, s.synced_total,",
    cls: "text-ink",
  },
  { text: "  (i.charged_total - s.synced_total)", cls: "text-ink" },
  { text: "AS", cls: "text-accent" },
  { text: "  variance", cls: "text-ink" },
  { text: "FROM", cls: "text-accent" },
  { text: "  billing_invoice i", cls: "text-ink" },
  { text: "JOIN", cls: "text-accent" },
  {
    text: "  billing_account a ON a.account_id = i.account_id",
    cls: "text-ink",
  },
  { text: "LEFT JOIN", cls: "text-accent" },
  {
    text: "  warehouse_invoice_sync s ON s.invoice_id = i.invoice_id",
    cls: "text-ink",
  },
  { text: "WHERE", cls: "text-accent" },
  {
    text: "  i.invoice_month BETWEEN :from_month AND :to_month",
    cls: "text-ink",
  },
  { text: "  AND NVL(s.synced_total, -1) <> i.charged_total", cls: "text-ink" },
  { text: "ORDER BY", cls: "text-accent" },
  { text: "  ABS(i.charged_total - s.synced_total) DESC;", cls: "text-ink" },
];

const rows = [
  {
    ref: "ACCT-000418",
    month: "2024-03",
    charged: "1,240.00",
    synced: "1,240.00",
    variance: "0.00",
  },
  {
    ref: "ACCT-001177",
    month: "2024-03",
    charged: "860.50",
    synced: "845.50",
    variance: "15.00",
  },
  {
    ref: "ACCT-002903",
    month: "2024-04",
    charged: "2,115.75",
    synced: "—",
    variance: "unsynced",
  },
  {
    ref: "ACCT-003560",
    month: "2024-04",
    charged: "430.00",
    synced: "430.00",
    variance: "0.00",
  },
];

export function SqlPreview() {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-[#0c0c0e]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="mono text-[0.625rem] tracking-wide text-faint">
          variance_check.sql
        </span>
        <span className="mono text-[0.625rem] tracking-wide text-faint">
          sample data
        </span>
      </div>

      <pre
        tabIndex={0}
        role="region"
        aria-label="Reconciliation query, horizontally scrollable"
        className="mono overflow-x-auto px-4 py-4 text-[0.75rem] leading-[1.7]"
      >
        <code>
          {query.map((line, index) => (
            <span key={index} className={`block ${line.cls}`}>
              {line.text}
            </span>
          ))}
        </code>
      </pre>

      <div
        tabIndex={0}
        role="region"
        aria-label="Illustrative query results, horizontally scrollable"
        className="min-w-0 overflow-x-auto border-t border-line"
      >
        <table className="mono w-full min-w-[34rem] text-left text-[0.6875rem]">
          <caption className="sr-only">
            Illustrative query results using fictional account references.
          </caption>
          <thead>
            <tr className="text-faint">
              {["ACCOUNT_REF", "MONTH", "CHARGED", "SYNCED", "VARIANCE"].map(
                (head) => (
                  <th
                    key={head}
                    scope="col"
                    className="px-4 py-2.5 font-normal tracking-[0.1em]"
                  >
                    {head}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="text-muted">
            {rows.map((row) => (
              <tr key={row.ref} className="border-t border-line/60">
                <td className="px-4 py-2.5 text-ink">{row.ref}</td>
                <td className="px-4 py-2.5">{row.month}</td>
                <td className="px-4 py-2.5">{row.charged}</td>
                <td className="px-4 py-2.5">{row.synced}</td>
                <td
                  className={`px-4 py-2.5 ${
                    row.variance === "0.00" ? "text-faint" : "text-accent"
                  }`}
                >
                  {row.variance}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
