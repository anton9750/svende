
import { useEffect, useState } from "react";

// #type - Import Schedule data structure
import type { ScheduleData } from "../types/schedule.types";
import type { ApiTeamDetail, ApiUserDetail } from "../types/api.types";
import { API_BASE_URL, resolveImageUrl } from "../services/api/config";

// #data - Demo team shown on the Schedule page, since the page has no
// route param to pick one.
const SCHEDULE_TEAM_ID = 1;


// #hook - Fetch Schedule data from the API
export const useSchedule = () => {

    const [schedule, setSchedule] = useState<ScheduleData | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        let ignore = false;

        // #fetch - Get the team, then its trainer, from the API
        const fetchSchedule = async () => {

            try {

                const teamResponse = await fetch(`${API_BASE_URL}/api/teams/${SCHEDULE_TEAM_ID}`);

                if (!teamResponse.ok) {
                    throw new Error("Failed to fetch Schedule");
                }

                const team: ApiTeamDetail = await teamResponse.json();

                // #trainer - A second call for the trainer's bio (team detail only has name/image)
                const userResponse = await fetch(`${API_BASE_URL}/api/users/${team.userId}`);
                const user: ApiUserDetail | null = userResponse.ok ? await userResponse.json() : null;

                if (!ignore) {
                    setSchedule({
                        title: team.name,
                        heroImage: resolveImageUrl(team.image?.url),
                        trainer: {
                            name: team.user.name,
                            bio: user?.description ?? null,
                            profileImage: resolveImageUrl(team.user.image?.url),
                        },
                    });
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


        fetchSchedule();

        return () => {
            ignore = true;
        };

    }, []);


    // #return - Expose data to Schedule page
    return {
        schedule,
        loading,
        error,
    };

};
