import { Navigate, useParams } from "react-router-dom";
import { order } from "../../playground/DayOne";
import BaselineDiscoveryMission from "../../features/missions/components/BaselineDiscoveryMission";

export default function Play() {
  const { tier, day, idx } = useParams();
  if (
    Number(day) === 1 &&
    ["1", "t1", "tier1", "foundation"].includes(tier ?? "") &&
    order[Number(idx)]
  )
    return <Navigate replace to={"/discover/" + order[Number(idx)]} />;
  return <BaselineDiscoveryMission />;
}
