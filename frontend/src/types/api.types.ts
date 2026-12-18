// #type - Raw shapes returned by the fithub-api-ts-sqlite backend

export interface ApiImage {
    url: string;
}

export interface ApiRating {
    id: number;
    numStars: number;
    userId: number;
}

// #type - GET /api/teams list item
export interface ApiTeam {
    id: number;
    name: string;
    image: ApiImage;
    ratings: ApiRating[];
}

// #type - GET /api/teams/:id
export interface ApiTeamDetail extends ApiTeam {
    description: string;
    day: string;
    time: string;
    maxParticipants: number;
    userId: number;
    user: {
        name: string;
        image: ApiImage;
    };
}

// #type - GET /api/users list item
export interface ApiUser {
    id: number;
    name: string;
    email: string;
    image: ApiImage;
}

// #type - GET /api/users/:id
export interface ApiUserDetail extends ApiUser {
    description: string;
    isActive: boolean;
}

// #type - GET /api/bookings list item
export interface ApiBooking {
    id: number;
    userId: number;
    teamId: number;
    user: { name: string };
    team: { name: string };
}

// #helper - Average star rating (0-5) from a team's embedded ratings
export const averageRating = (ratings: ApiRating[]): number => {

    if (ratings.length === 0) {
        return 0;
    }

    const total = ratings.reduce((sum, rating) => sum + rating.numStars, 0);
    return Math.round(total / ratings.length);

};
