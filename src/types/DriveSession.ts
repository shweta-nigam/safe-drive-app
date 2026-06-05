export interface DriveStats {
  trips: number;
  harshBraking: number;
  harshAcceleration: number;
  sharpTurns: number;
  phoneHandling: number;
}

export interface DriveSession {
  score: number;
  duration: number;
  stats: DriveStats;
}