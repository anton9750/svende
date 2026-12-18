
import { useEffect, useState } from "react";
import type { SearchResults } from "../types/search.types";
import type { ApiTeam, ApiUser } from "../types/api.types";
import { averageRating } from "../types/api.types";
import { API_BASE_URL, resolveImageUrl } from "../services/api/config";

// #data - Shown when the keyword field is empty
const DEFAULT_CLASS_NAMES = ["aerobics", "spinning for beginners", "weights++"];

// #hook - Fetch search results (classes + trainers) from the API for a keyword
export const useSearch = (query: string) => {

    const [results, setResults] = useState<SearchResults | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        // #cleanup - Ignore the response if a newer search started first
        let ignore = false;

        const fetchResults = async () => {

            try {

                setLoading(true);
                setError(null);

                const [teamsResponse, usersResponse] = await Promise.all([
                    fetch(`${API_BASE_URL}/api/teams`),
                    fetch(`${API_BASE_URL}/api/users`),
                ]);

                if (!teamsResponse.ok || !usersResponse.ok) {
                    throw new Error("Failed to fetch search results");
                }

                const teams: ApiTeam[] = await teamsResponse.json();
                const users: ApiUser[] = await usersResponse.json();

                // #filter - Matching keyword, or the curated defaults when empty
                const matchingTeams = query
                    ? teams.filter((team) => team.name.toLowerCase().includes(query.toLowerCase()))
                    : teams.filter((team) => DEFAULT_CLASS_NAMES.includes(team.name.toLowerCase()));

                const matchingUsers = query
                    ? users.filter((user) => user.name.toLowerCase().includes(query.toLowerCase()))
                    : users;

                const data: SearchResults = {

                    query,

                    classes: matchingTeams.map((team) => ({
                        id: String(team.id),
                        name: team.name,
                        image: resolveImageUrl(team.image?.url),
                        rating: averageRating(team.ratings),
                    })),

                    trainers: matchingUsers.map((user) => ({
                        id: String(user.id),
                        name: user.name,
                        profileImage: resolveImageUrl(user.image?.url),
                        bio: null,
                    })),

                };

                if (!ignore) {
                    setResults(data);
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

        fetchResults();

        return () => {
            ignore = true;
        };

    }, [query]);

    return {
        results,
        loading,
        error,
    };
};
