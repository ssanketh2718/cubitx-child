import { Navigate, useParams } from "react-router-dom";
import { order } from "../../playground/DayOne";
import BaselineDiscoveryMission from "../../features/missions/components/BaselineDiscoveryMission";

export default function Play() {
  const { tier, day, idx } = useParams();
  if (
    Number(day) >= 1 &&
    Number(day) <= 30 &&
    Number.isInteger(Number(day)) &&
    ["1", "t1", "tier1", "foundation"].includes(tier ?? "") &&
    order[Number(idx)]
  )
    return (
      <Navigate
        replace
        to={"/home?tier=1&day=" + Number(day) + "&step=" + (Number(idx) + 1)}
      />
    );
  return <BaselineDiscoveryMission />;
}
