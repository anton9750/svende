import styled from "styled-components";

import ClockDisplay from "../shared/ClockDisplay";

// #styled - Top navigation bar
const Bar = styled.header`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
`;

// #styled - Current time, pinned to the top left of the bar
const Clock = styled(ClockDisplay)`
    position: absolute;
    top: ${({ theme }) => theme.spacing.md};
    left: ${({ theme }) => theme.spacing.lg};
`;

// #styled - Chevron icon button in the top bar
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

// #styled - Top bar title
const Title = styled.h1`
    margin: 0;

    font-size: 1.125rem;
    font-weight: 700;
`;

// #styled - Balances the back button so the title stays centered
// (the menu itself lives once in MainLayout, over every page)
const Spacer = styled.div`
    width: 32px;
    height: 32px;
`;

// #component - Back navigation, title, menu, and the current time for the Search page
const SearchTopBar = () => {

    return (
        <Bar>

            <Clock />

            <IconButton type="button" aria-label="Go back">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="18 15 12 9 6 15" />
                </svg>
            </IconButton>

            <Title>Search</Title>

            <Spacer />

        </Bar>
    );
};

export default SearchTopBar;
