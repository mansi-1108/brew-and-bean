// Small bar chart made with plain CSS (no chart library).
// Hover, tap or Tab to a bar to see its value. "Show table" lists every number.

const money = (n) => n.toFixed(2);

export default function BarChart({ title, data, format = money, horizontal = false }) {
  const max = Math.max(0, ...data.map((d) => d.value));

  return (
    <figure className="ad-card ad-chart">
      <figcaption>{title}</figcaption>

      {max === 0 ? (
        <p className="ad-empty">No sales yet.</p>
      ) : horizontal ? (
        <ul className="ad-rows">
          {data.map((d) => (
            <li key={d.label}>
              <span>{d.label}</span>
              <div>
                <i style={{ width: `${(d.value / max) * 100}%` }} />
              </div>
              <b>{format(d.value)}</b>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <p className="ad-peak">Highest: {format(max)}</p>
          <div className="ad-cols">
            {data.map((d) => (
              <div
                key={d.label}
                className="ad-col"
                tabIndex={0}
                aria-label={`${d.label}: ${format(d.value)}`}
              >
                <span className="ad-tip">
                  {d.label}: {format(d.value)}
                </span>
                <i style={{ height: `${(d.value / max) * 100}%` }} />
                <small>{d.label}</small>
              </div>
            ))}
          </div>
        </>
      )}

      {max > 0 && (
        <details>
          <summary>Show table</summary>
          <table>
            <tbody>
              {data.map((d) => (
                <tr key={d.label}>
                  <th scope="row">{d.label}</th>
                  <td>{format(d.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </figure>
  );
}
