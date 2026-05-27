export interface DishInfo {
  label: string;
  name: string;
  description: string;
}

export interface MatchInfo {
  teamHome: string;
  teamAway: string;
  competition: string;
  date: string;
  time: string;
  venue: string;
}

export interface DailyContent {
  platDuJour: DishInfo;
  dessertDuJour: DishInfo;
  match: MatchInfo;
}
