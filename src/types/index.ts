export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Summoner {
  id: number;
  puuid: string;
  game_name: string;
  tag_line: string;
  summoner_id?: string;
  summoner_level: number;
  profile_icon_id: number;
  created_at: string;
  updated_at: string;
}

export interface Participant {
  kills: number;
  deaths: number;
  assists: number;
  totalMinionsKilled: number;
  neutralMinionsKilled: number;
  totalDamageDealtToChampions: number;
  totalDamageTaken: number;
  visionScore: number;
  timeCCingOthers: number;
  championName: string;
  summonerName: string;
  teamId: number;
}

export interface MatchInfo {
  gameCreation: number;
  gameDuration: number;
  gameId: string;
  participants: Participant[];
}

export interface Match {
  match_id: string;
  data: {
    info: MatchInfo;
  };
  score: number;
}

export interface Build {
  id: number;
  user_id: number;
  champion_name: string;
  build_name: string;
  items: number[];
  runes?: string[];
  description?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateBuildRequest {
  champion_name: string;
  build_name: string;
  items: number[];
  runes?: string[];
  description?: string;
  is_public?: boolean;
}
