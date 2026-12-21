export function badgesFor(
  day: number,
  first: string,
  after: string,
  checked: boolean,
) {
  const wins: string[] = [];
  if (checked) {
    wins.push("Reason Builder");
    if (after === "I need more clues") wins.push("Sharp Eye");
    if (day >= 21 && day <= 25 && after !== "I need more clues")
      wins.push("Wise Planner");
    if (day === 5 || day >= 26) wins.push("Smart Checker");
    if (
      first !== after &&
      first !== "I need more clues" &&
      after !== "I need more clues"
    )
      wins.push("Mind Changer");
    if (day >= 16 && day <= 20) wins.push("Fair Tester");
  } else wins.push("Try Again Star");
  return wins;
}

export function nextDay(seen: Set<string>, paid: boolean) {
  for (let day = 1; day <= 30; day++) {
    const limit = paid || day === 1 ? 5 : 2;
    for (let slot = 1; slot <= limit; slot++) {
      if (!seen.has("d" + day + "m" + slot)) return day;
    }
  }
  return 30;
}
