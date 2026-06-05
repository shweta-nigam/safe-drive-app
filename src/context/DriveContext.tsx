import { createContext, useState, ReactNode, useContext } from "react";

type DriveStats = {
  trips: number;
  distance: number;

  harshBraking: number;
  harshAcceleration: number;
  sharpTurns: number;
  phoneHandling: number;
};

type DriveContextType = {
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;

  duration: number;
  setDuration: React.Dispatch<React.SetStateAction<number>>;

  isDriving: boolean;
  setIsDriving: React.Dispatch<React.SetStateAction<boolean>>;

  stats: DriveStats;

  setStats: React.Dispatch<React.SetStateAction<DriveStats>>;

  resetDrive: () => void;

  events: string[];
  setEvents: React.Dispatch<React.SetStateAction<string[]>>;
};

//create context
const DriveContext = createContext<DriveContextType | null>(null);

//create provider
type Props = {
  children: ReactNode;
};

export function DriveProvider({ children }: Props) {
  const [score, setScore] = useState(100);
  const [duration, setDuration] = useState(0);
  const [isDriving, setIsDriving] = useState(false);

 const [stats, setStats] = useState<DriveStats>({
  trips: 0,
  distance: 0,

  harshBraking: 0,
  harshAcceleration: 0,
  sharpTurns: 0,
  phoneHandling: 0,
});

  const [events, setEvents] = useState<string[]>([]);

  const resetDrive = () => {
  setScore(100);
  setDuration(0);
  setIsDriving(false);
  setEvents([]);

 setStats(prev => ({
  ...prev,
  distance: 0,
  harshBraking: 0,
  harshAcceleration: 0,
  sharpTurns: 0,
  phoneHandling: 0,
}));
};


  return (
    <DriveContext.Provider 
    value={{
        score,
        setScore,

        duration,
        setDuration,

        events,
        setEvents,

        isDriving,
        setIsDriving,

        stats,
        setStats,

        resetDrive
    }}
    >
{children}
    </DriveContext.Provider>
  )
}


export function useDrive (){
    const context = useContext(DriveContext);

    if(!context){
         throw new Error(
      "useDrive must be used inside DriveProvider"
    );
    }

    return context
}