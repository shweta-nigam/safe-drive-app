export interface DriveSession {
  startTime: number;
  endTime?: number;

  harshBrakes: number;
  harshAccelerations: number;
  sharpTurns: number;
  phoneHandling: number;
  deviceMovement: number;

  score: number;
}