import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function PredictionTable({
  headers = [],
  rows = [],
  predictions = [],
}) {
  return (
    <div className="mt-8 overflow-hidden rounded border border-slate-700 shadow-lg">
      <Table>
        <TableCaption className="py-4 text-sm text-slate-400">
          Prediction Results
        </TableCaption>

        {/* ---------- HEADER ---------- */}
        <TableHeader>
          <TableRow className="bg-slate-900">
            {headers.map((header, idx) => (
              <TableHead
                key={idx}
                className="text-center text-xs font-semibold tracking-wide text-slate-200 uppercase"
              >
                {header.replace('_', ' ')}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        {/* ---------- BODY ---------- */}
        <TableBody className="bg-slate-800">
          {rows.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              className="border-slate-700 transition-colors hover:bg-slate-700"
            >
              {row.map((cell, cellIndex) => (
                <TableCell
                  key={cellIndex}
                  className="text-center text-sm text-slate-100"
                >
                  {cell}
                </TableCell>
              ))}

              <TableCell className="text-center font-semibold">
                <span
                  className={`rounded-md px-3 py-1 text-sm ${
                    predictions[rowIndex] >= 0.5
                      ? 'bg-emerald-600/20 text-emerald-400'
                      : 'bg-rose-600/20 text-rose-400'
                  }`}
                >
                  {predictions[rowIndex] ?? '—'}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
