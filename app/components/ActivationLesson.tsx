import { Fragment } from "react";
import styles from "./ActivationLesson.module.css";

// [signups, activated_users] from sample-product-growth.csv at the lab revision
// linked in projects.ts. Each week follows the CSV's channel order.
const channels = ["Organic", "Referral", "Paid Search", "Partners"];
const weeks = [
  { date: "Apr 6", rows: [[420, 248], [180, 126], [360, 205], [120, 82]] },
  { date: "Apr 13", rows: [[432, 257], [187, 132], [375, 214], [128, 89]] },
  { date: "Apr 20", rows: [[445, 269], [195, 139], [392, 225], [137, 96]] },
  { date: "Apr 27", rows: [[458, 279], [203, 146], [410, 233], [148, 106]] },
  { date: "May 4", rows: [[472, 288], [214, 157], [455, 236], [161, 118]] },
  { date: "May 11", rows: [[486, 299], [225, 168], [485, 230], [176, 131]] },
  { date: "May 18", rows: [[498, 306], [236, 177], [510, 221], [191, 142]] },
  { date: "May 25", rows: [[510, 312], [245, 184], [530, 210], [205, 151]] },
].map(({ date, rows }) => {
  const signups = rows.reduce((total, [count]) => total + count, 0);
  const activated = rows.reduce((total, [, count]) => total + count, 0);
  return { date, rows, signups, activated, rate: percent(activated, signups) };
});

function percent(count: number, total: number) {
  return (100 * count / total).toFixed(2) + "%";
}

export function ActivationLesson() {
  const peak = Math.ceil(Math.max(...weeks.map(week => week.signups)) / 500) * 500;
  return (
    <fieldset className={styles.lesson}>
      <legend className="micro">Choose a week · Synthetic data</legend>
      <div className={styles.plot}>
        <div className={styles.key} aria-hidden="true">
          <span>Signups</span><span>Activated</span>
        </div>
        <div className={styles.axis} aria-hidden="true">
          <span>{peak.toLocaleString("en-US")}</span><span>{peak / 2}</span><span>0</span>
        </div>
        {weeks.map(({ date, rows, signups, activated, rate }, i) => (
          <Fragment key={date}>
            <input
              type="radio" name="week" id={"week-" + i} value={date}
              defaultChecked={i === weeks.length - 1}
              aria-label={date + ": " + activated + " of " + signups + " signups activated, " + rate}
            />
            <label htmlFor={"week-" + i}>
              <span className={styles.bars} aria-hidden="true">
                <span style={{ height: percent(signups, peak) }} />
                <span style={{ height: percent(activated, peak) }} />
              </span>
              <span className={styles.date}>{date}</span>
            </label>
            <div className={styles.result}>
              <table>
                <caption>Week of {date}, 2026</caption>
                <thead>
                  <tr>
                    <th scope="col">Channel</th><th scope="col">Signups</th>
                    <th scope="col">Activated</th><th scope="col">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([total, active], index) => (
                    <tr key={channels[index]}>
                      <th scope="row">{channels[index]}</th>
                      <td>{total}</td><td>{active}</td><td>{percent(active, total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={styles.equation}>
                <span>Activation rate</span>
                <span>{activated} ÷ {signups.toLocaleString("en-US")} = <strong>{rate}</strong></span>
              </p>
            </div>
          </Fragment>
        ))}
      </div>
    </fieldset>
  );
}
