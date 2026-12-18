import { useEffect, useState } from "react";
import type { HomepageData } from "../types/homepage.types";
import type { ApiTeam } from "../types/api.types";
import { API_BASE_URL, resolveImageUrl } from "../services/api/config";

// #hook - There's no dedicated homepage resource on the API, so the hero
// images are taken from the first two teams, with a static tagline.

export const useHomepage = () => {

    const [homepage, setHomepage] = useState<HomepageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        let ignore = false;

        const fetchHomepage = async () => {

            try {

                const response = await fetch(`${API_BASE_URL}/api/teams`);

                if (!response.ok) {
                    throw new Error("Failed to fetch homepage");
                }

                const teams: ApiTeam[] = await response.json();

                if (!ignore) {
                    setHomepage({
                        image: resolveImageUrl(teams[0]?.image?.url) ?? "",
                        secondImage: resolveImageUrl(teams[1]?.image?.url) ?? "",
                        text: "Push your limits. Train like a pro.",
                    });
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

        fetchHomepage();

        return () => {
            ignore = true;
        };

    }, []);

    return {
        homepage,
        loading,
        error,
    };
};
