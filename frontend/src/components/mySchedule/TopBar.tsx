import styled from "styled-components";
import { useNavigate } from "react-router-dom";

// #styled - Top navigation bar
const Bar = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
`;

// #styled - Back button
const IconButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 32px;
    height: 32px;

    background: none;
    border: none;
    padding: 0;

    color: ${({ theme }) => theme.colors.text};
    cursor: pointer;
`;

// #styled - Top bar title, with a short accent underline
const Title = styled.h1`
    position: relative;
    margin: 0;
    padding-bottom: ${({ theme }) => theme.spacing.xs};

    font-size: 1.125rem;
    font-weight: 700;

    color: ${({ theme }) => theme.colors.text};

    &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);

        width: 24px;
        height: 3px;

        background: ${({ theme }) => theme.colors.primary};
        border-radius: ${({ theme }) => theme.borderRadius.full};
    }
`;

// #styled - Balances the back button so the title stays centered
// (the burger menu itself lives once in MainLayout, over every page)
const Spacer = styled.div`
    width: 32px;
    height: 32px;
`;

// #component - Back navigation and centered title
const TopBar = () => {

    const navigate = useNavigate();

    return (
        <Bar>

            <IconButton
                type="button"
                aria-label="Go back"
                onClick={() => navigate(-1)}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                </svg>
            </IconButton>

            <Title>My Schedule</Title>

            <Spacer />

        </Bar>
    );
};

export default TopBar;
