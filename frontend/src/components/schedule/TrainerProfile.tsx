
import styled from "styled-components";

// #props - Trainer information received from Schedule page
interface TrainerProfileProps {
    trainer: {
        name: string;
        bio: string | null;
        profileImage: string | null;
    };
}


// #styled - Trainer profile container
const ProfileContainer = styled.section`
    display: flex;
    align-items: flex-start;

    gap: ${({ theme }) => theme.spacing.md};

    width: 100%;
`;


// #styled - Trainer image
const TrainerImage = styled.img`
    width: 56px;
    height: 56px;

    flex-shrink: 0;

    object-fit: cover;

    border-radius: ${({ theme }) => theme.borderRadius.full};
`;


// #styled - Trainer information
const TrainerInfo = styled.div`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.xs};
`;


// #styled - Trainer name
const TrainerName = styled.h3`
    margin: 0;

    font-size: 1rem;
    font-weight: 700;

    color: ${({ theme }) => theme.colors.text};
`;


// #styled - Trainer description
const TrainerDescription = styled.p`
    margin: 0;

    font-size: 0.8125rem;
    line-height: 1.5;

    color: ${({ theme }) => theme.colors.textSecondary};
`;


// #component - Trainer profile section
const TrainerProfile = ({ trainer }: TrainerProfileProps) => {

    return (

        <ProfileContainer>

            {/* #image - Trainer profile picture */}
            {trainer.profileImage && (
                <TrainerImage
                    src={trainer.profileImage}
                    alt={trainer.name}
                />
            )}


            {/* #info - Trainer details */}
            <TrainerInfo>

                <TrainerName>
                    {trainer.name}
                </TrainerName>

                {trainer.bio && (
                    <TrainerDescription>
                        {trainer.bio}
                    </TrainerDescription>
                )}

            </TrainerInfo>

        </ProfileContainer>

    );

};

export default TrainerProfile;
