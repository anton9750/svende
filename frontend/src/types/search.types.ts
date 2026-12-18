// #type - A single class result on the Search page
export interface SearchClass {
    id: string;
    name: string;
    image: string | null;
    rating: number;
}

// #type - A single trainer result on the Search page
export interface SearchTrainer {
    id: string;
    name: string;
    profileImage: string | null;
    bio: string | null;
}

// #type - Full response from GET /api/search
export interface SearchResults {
    query: string;
    classes: SearchClass[];
    trainers: SearchTrainer[];
}
