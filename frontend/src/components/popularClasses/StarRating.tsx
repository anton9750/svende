import styled from "styled-components";

interface StarRatingProps {
    rating: number;
    outOf?: number;
}

// #styled - Row of stars
const StarRow = styled.div`
    display: flex;
    gap: 2px;

    font-size: 0.75rem;
    line-height: 1;
    letter-spacing: 1px;

    color: #000000;
`;

// #component - Star rating out of a given total, defaulting to 5
const StarRating = ({ rating, outOf = 5 }: StarRatingProps) => {

    return (
        <StarRow aria-label={`${rating} out of ${outOf} stars`}>
            {Array.from({ length: outOf }, (_, index) => (
                <span key={index}>
                    {index < rating ? "★" : "☆"}
                </span>
            ))}
        </StarRow>
    );
};

export default StarRating;
