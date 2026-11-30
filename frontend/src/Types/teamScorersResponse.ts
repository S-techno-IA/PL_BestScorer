import type { Scorer } from "./scorer";
import type { TeamDetail } from "./teamDetail";

export type TeamScorersResponse = {
  team: TeamDetail;
  scorers: Scorer[];
};
