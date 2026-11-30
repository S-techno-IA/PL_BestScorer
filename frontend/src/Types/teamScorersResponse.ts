import type { Scorer } from "./scorer";
import type { TeamDetail } from "../Types/TeamDetail";

export type TeamScorersResponse = {
  team: TeamDetail;
  scorers: Scorer[];
};
