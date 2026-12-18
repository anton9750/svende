
import { useEffect, useState } from "react";

// #type - Import My Schedule entry structure
import type { MyScheduleEntry } from "../types/mySchedule.types";
import type { ApiTeam, ApiTeamDetail } from "../types/api.types";
import { API_BASE_URL } from "../services/api/config";


// #hook - "My Schedule" shows the weekly recurring class schedule (each
// Team's day/time/trainer). There's no per-date booking calendar on the
// API — Team.day/time is a repeating weekday+time, not a specific date —
// and Bookings don't carry day/time themselves, so the schedule is built
// straight from the teams.
export const useMySchedule = () => {

    const [entries, setEntries] = useState<MyScheduleEntry[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        let ignore = false;

        // #fetch - Get every class, then each one's day/time/trainer (only on team detail)
        const fetchMySchedule = async () => {

            try {

                const listResponse = await fetch(`${API_BASE_URL}/api/teams`);

                if (!listResponse.ok) {
                    throw new Error("Failed to fetch My Schedule");
                }

                const teams: ApiTeam[] = await listResponse.json();

                const details = await Promise.all(
                    teams.map(async (team) => {
                        const detailResponse = await fetch(`${API_BASE_URL}/api/teams/${team.id}`);
                        return detailResponse.ok ? (await detailResponse.json()) as ApiTeamDetail : null;
                    })
                );

                const data: MyScheduleEntry[] = details
                    .filter((team): team is ApiTeamDetail => team !== null)
                    .map((team) => ({
                        day: team.day,
                        time: team.time,
                        className: team.name,
                        trainerName: team.user.name,
                    }));


                if (!ignore) {
                    setEntries(data);
                }

            } catch (error) {

                // #error - Handle possible errors
                if (!ignore) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "An unknown error occurred"
                    );
                }

            } finally {

                // #loading - Stop loading
                if (!ignore) {
                    setLoading(false);
                }

            }

        };


        fetchMySchedule();

        return () => {
            ignore = true;
        };

    }, []);


    // #return - Expose data to My Schedule page
    return {
        entries,
        loading,
        error,
    };

};
