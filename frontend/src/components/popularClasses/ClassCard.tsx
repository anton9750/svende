import styled from "styled-components";

import type { PopularClass } from "../../types/popularClasses.types";
import StarRating from "./StarRating";

interface ClassCardProps {
    exercise: PopularClass;
    rating: number;
}

// #styled - Individual class card
const Card = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.xs};
`;

// #styled - Class image wrapper, keeps a consistent square shape
const ImageWrapper = styled.div`
    position: relative;

    width: 100%;
    aspect-ratio: 1 / 1;

    overflow: hidden;
    border-radius: ${({ theme }) => theme.borderRadius.md};
`;

// #styled - Class image
const Image = styled.img`
    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;
`;

// #styled - Class name, below the image
const Name = styled.h3`
    margin: 0;

    color: #000000;
    font-size: 0.8125rem;
    font-weight: 600;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

// #component - Single class card: image, name, and star rating
const ClassCard = ({ exercise, rating }: ClassCardProps) => {

    return (
        <Card>

            <ImageWrapper>
                <Image
                    src={exercise.image ?? ""}
                    alt={exercise.name}
                />
            </ImageWrapper>

            <Name>
                {exercise.name}
            </Name>

            <StarRating rating={rating} />

        </Card>
    );
};

export default ClassCard;
