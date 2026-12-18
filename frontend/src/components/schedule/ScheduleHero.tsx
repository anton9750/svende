
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

// #component - Reuse the same live-clock logic used in PopularClasses' TopBar
import ClockDisplay from "../shared/ClockDisplay";

// #props - Data received from Schedule page
interface ScheduleHeroProps {
    image: string | null;
}


// #fallback - Shown instead of HeroImage when no image is available
// (e.g. the backend/Sanity isn't reachable), so Sign up still shows up.
const HeroFallback = styled.div`
    width: 100%;
    height: 100%;

    background: ${({ theme }) => theme.colors.surfaceLight};
`;


// #styled - Hero image container
const HeroContainer = styled.section`
    position: relative;

    width: 100%;
    height: 45vh;
    height: 45svh;

    overflow: hidden;
`;


// #styled - Hero image
const HeroImage = styled.img`
    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;
`;


// #styled - Mobile status-bar clock, pinned to the top left of the hero
const StatusClock = styled(ClockDisplay)`
    position: absolute;
    z-index: 1;

    top: ${({ theme }) => theme.spacing.sm};
    left: ${({ theme }) => theme.spacing.md};

    color: #ffffff;
`;


// #styled - Back / menu controls row, overlaid on the hero image
const TopControls = styled.div`
    position: absolute;
    z-index: 1;

    top: ${({ theme }) => theme.spacing.lg};
    left: 0;
    right: 0;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 0 ${({ theme }) => theme.spacing.md};
`;


// #styled - Chevron / menu icon buttons
const IconButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 32px;
    height: 32px;

    background: none;
    border: none;
    padding: 0;

    color: #ffffff;
    cursor: pointer;
`;


// #styled - Bottom gradient overlay holding the signup button
const BottomOverlay = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;

    display: flex;
    align-items: center;
    justify-content: flex-end;

    padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg};

    background: linear-gradient(to top, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0));
`;


// #styled - Signup button
const SignupButton = styled.button`
    padding: 10px 22px;

    background: ${({ theme }) => theme.colors.primary};
    color: #ffffff;

    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.full};

    font-size: 0.9375rem;
    font-weight: 600;

    cursor: pointer;
`;


// #component - Schedule hero section
const ScheduleHero = ({ image }: ScheduleHeroProps) => {

    const navigate = useNavigate();


    return (

        <HeroContainer>

            {/* #image - Main Schedule image, or a fallback so Sign up always shows */}
            {image ? (
                <HeroImage
                    src={image}
                    alt="Fitness training"
                />
            ) : (
                <HeroFallback />
            )}


            {/* #clock - Live time, reusing the same logic as PopularClasses' TopBar */}
            <StatusClock />


            {/* #controls - Back and menu icons over the image */}
            <TopControls>

                <IconButton type="button" aria-label="Go back">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </IconButton>

                <IconButton type="button" aria-label="Open menu">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="4" y1="7" x2="20" y2="7" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="17" x2="20" y2="17" />
                    </svg>
                </IconButton>

            </TopControls>


            {/* #button - Signup button over image */}
            <BottomOverlay>
                <SignupButton type="button" onClick={() => navigate("/login")}>
                    Sign up
                </SignupButton>
            </BottomOverlay>

        </HeroContainer>

    );

};

export default ScheduleHero;
