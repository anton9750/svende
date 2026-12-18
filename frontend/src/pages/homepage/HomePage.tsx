
import styled from "styled-components";
import { useHomepage } from "../../hooks/usehomepage";
import { useNavigate } from "react-router-dom";

// #styled - Homepage image
const HeroImage = styled.img`
    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;
`;

// #styled - Image section
const HeroSection = styled.section`
    position: relative;

    width: 100%;
    height: 50vh;
    height: 50svh;

    margin: 0;
    padding: 0;

    overflow: hidden;
`;

// #styled - Text overlay on the first image
const HeroCaption = styled.div`
    position: absolute;
    left: ${({ theme }) => theme.spacing.lg};
    bottom: ${({ theme }) => theme.spacing.xxl};

    color: ${({ theme }) => theme.colors.text};
`;

// #styled - "Believe Yourself" heading
const HeroTitle = styled.h1`
    margin: 0;

    font-size: 2rem;
    line-height: 1.15;
    font-weight: 700;
`;

// #styled - "Train like a pro" subline with a short leading dash
const HeroSubtitle = styled.p`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};

    margin: ${({ theme }) => theme.spacing.sm} 0 0;

    font-size: 1rem;
    font-weight: 500;

    &::before {
        content: "";

        display: inline-block;
        width: ${({ theme }) => theme.spacing.lg};
        height: 2px;

        background: ${({ theme }) => theme.colors.text};
    }
`;

// #styled - Button overlay on the second image
const StartTrainingButton = styled.button`
    position: absolute;
    right: ${({ theme }) => theme.spacing.lg};
    bottom: ${({ theme }) => theme.spacing.lg};

    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.full};

    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};

    background: ${({ theme }) => theme.colors.text};
    color: ${({ theme }) => theme.colors.background};

    font-size: 1rem;
    font-weight: 600;
`;

// #component - Homepage
const Homepage = () => {
    const navigate = useNavigate();

    const { homepage, loading, error } = useHomepage();

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error || !homepage) {
        return <p>Could not load homepage.</p>;
    }

    return (
        <>
            {/* #image - First homepage image */}
            <HeroSection>
                <HeroImage
                    src={homepage.image}
                    alt="Fitness gym"
                />

                {/* #caption - Overlaid headline */}
                <HeroCaption>
                    <HeroTitle>Believe Yourself</HeroTitle>
                    <HeroSubtitle>Train like a pro</HeroSubtitle>
                </HeroCaption>
            </HeroSection>

            {/* #image - Second homepage image */}
            <HeroSection>
                <HeroImage
                    src={homepage.secondImage}
                    alt="Fitness training"
                />

                {/* #cta - Overlaid call-to-action button */}
               {/* #cta - Overlaid call-to-action button */}
                <StartTrainingButton
             type="button"
                  onClick={() => navigate("/popular-classes")}
>
              Start training
                </StartTrainingButton>
            </HeroSection>
        </>
    );
};

export default Homepage;
