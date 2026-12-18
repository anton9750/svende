import styled from "styled-components";

import type { SearchTrainer } from "../../types/search.types";

interface TrainerCardProps {
    trainer: SearchTrainer;
}

// #styled - Single trainer row
const Card = styled.div`
    display: flex;
    align-items: flex-start;

    gap: ${({ theme }) => theme.spacing.md};
`;

// #styled - Trainer avatar
const Avatar = styled.img`
    width: 56px;
    height: 56px;

    flex-shrink: 0;

    object-fit: cover;
    border-radius: ${({ theme }) => theme.borderRadius.full};
`;

// #styled - Trainer name and bio
const Info = styled.div`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.xs};
`;

// #styled - Trainer name
const Name = styled.h3`
    margin: 0;

    font-size: 1rem;
    font-weight: 700;

    color: #000000;
`;

// #styled - Trainer bio
const Bio = styled.p`
    margin: 0;

    font-size: 0.8125rem;
    line-height: 1.5;

    color: ${({ theme }) => theme.colors.textSecondary};
`;

// #component - Single trainer card for the "Popular trainers" list
const TrainerCard = ({ trainer }: TrainerCardProps) => {

    return (
        <Card>

            {trainer.profileImage && (
                <Avatar
                    src={trainer.profileImage}
                    alt={trainer.name}
                />
            )}

            <Info>

                <Name>
                    {trainer.name}
                </Name>

                {trainer.bio && (
                    <Bio>
                        {trainer.bio}
                    </Bio>
                )}

            </Info>

        </Card>
    );
};

export default TrainerCard;
