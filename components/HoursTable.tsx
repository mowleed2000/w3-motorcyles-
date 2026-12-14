import { formatHoursRange, HOURS } from "@/lib/business";

export function HoursTable() {
  return (
    <table className="hours">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {HOURS.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            <td>{formatHoursRange(row.open, row.close)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
