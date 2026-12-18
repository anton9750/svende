import { useEffect, useState } from "react";

// #hook - Track the current time, updated every second
export const useCurrentTime = () => {

    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const intervalId = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(intervalId);
    }, []);

    return now;
};
