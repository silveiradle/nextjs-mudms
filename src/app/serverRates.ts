export interface Rate {
  season: number;
  experience: string;
  monsterDrop: string;
  reset: string;
  masterReset: string;
  maxStats: number;
  successRates: SuccessRate;
  events: EventStatus;
}
 
export interface SuccessRate {
    chaosMachine: string;
    blessSuccess: string;
    soulSuccess: string;
    lifeSuccess: string;
    darkRavenSuccess: string;
    darkHorseSuccess: string;
}

export interface EventStatus {
    goldenDragon: string;
    castleSiege: string;
    bloodCastle: string;
    chaosCastle: string;
    kanturu: string;
    raklion: string;
}

const serverRates: Rate = {
  season: 4,
  experience: "300x",
  monsterDrop: "70x",
  reset: "Lv. 400",
  masterReset: "100 resets",
  maxStats: 32767,
  successRates: {
    chaosMachine: "80%",
    blessSuccess: "80%",
    soulSuccess: "80%",
    lifeSuccess: "80%",
    darkRavenSuccess: "80%",
    darkHorseSuccess: "80%",
  },
  events: {
    goldenDragon: "ON",
    castleSiege: "OFF",
    bloodCastle: "ON",
    chaosCastle: "ON",
    kanturu: "ON",
    raklion: "ON",
  },
};

export default serverRates;
