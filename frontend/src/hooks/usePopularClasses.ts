
import { useEffect, useState } from "react";
import type { PopularClass } from "../types/popularClasses.types";
import type { ApiTeam } from "../types/api.types";
import { averageRating } from "../types/api.types";
import { API_BASE_URL, resolveImageUrl } from "../services/api/config";

// #hook - Fetch popular classes (teams) from the API

export const usePopularClasses = () => {

    const [popularClasses, setPopularClasses] = useState<PopularClass[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        let ignore = false;

        const fetchPopularClasses = async () => {

            try {

                const response = await fetch(`${API_BASE_URL}/api/teams`);

                if (!response.ok) {
                    throw new Error("Failed to fetch popular classes");
                }

                const teams: ApiTeam[] = await response.json();

                if (!ignore) {
                    setPopularClasses(teams.map((team) => ({
                        id: String(team.id),
                        name: team.name,
                        image: resolveImageUrl(team.image?.url),
                        rating: averageRating(team.ratings),
                    })));
                }

            } catch (error) {

                if (!ignore) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "An unknown error occurred"
                    );
                }

            } finally {

                if (!ignore) {
                    setLoading(false);
                }

            }
        };

        fetchPopularClasses();

        return () => {
            ignore = true;
        };

    }, []);

    return {
        popularClasses,
        loading,
        error,
    };
};
