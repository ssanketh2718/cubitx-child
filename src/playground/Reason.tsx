import { useState } from "react";
export type Check = [string, number, string];
export function Reason({
  test,
  pass,
  l = 0,
}: {
  test: Check;
  pass: (value: string) => void;
  l?: number;
}) {
  const [value, enter] = useState(""),
    [miss, fail] = useState(false);
  return (
    <form
      className="cxReason"
      onSubmit={(e) => {
        e.preventDefault();
        if (!value.trim()) return;
        if (Number(value) === test[1])
          pass(
            test[0] +
              " → " +
              value +
              (miss ? " · " + ["after a hint", "संकेतानंतर", "संकेत के बाद"][l] : ""),
          );
        else fail(true);
      }}
    >
      <label>
        {test[0]}
        <input
          aria-label={test[0]}
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          pattern="[0-9]+"
          required
          value={value}
          onChange={(e) => enter(e.target.value.replace(/[^0-9]/g, ""))}
        />
      </label>
      <button className="primary" disabled={!value}>
        {["Check", "तपास", "जाँचें"][l]}
      </button>
      {miss && <p role="alert">{test[2]}</p>}
    </form>
  );
}
