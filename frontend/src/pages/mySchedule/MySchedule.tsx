
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

// #hook - Fetch My Schedule data
import { useMySchedule } from "../../hooks/useMySchedule";

// #context - This page only applies once logged in
import { useAuth } from "../../context/AuthContext";

// #components - My Schedule page components
import TopBar from "../../components/mySchedule/TopBar";
import ScheduleRow from "../../components/mySchedule/ScheduleRow";


// #styled - Main page container, with a faint diagonal hatch for texture
const PageContainer = styled.main`
    width: 100%;
    min-height: 100vh;

    background:
        repeating-linear-gradient(
            135deg,
            ${({ theme }) => theme.colors.surface} 0 2px,
            transparent 2px 14px
        ),
        ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
`;


// #styled - Count of booked classes, under the TopBar title
const Subtitle = styled.p`
    margin: 0;

    padding: 0 ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md};

    font-size: 0.8125rem;
    color: ${({ theme }) => theme.colors.textSecondary};
`;


// #styled - List of booked classes
const ScheduleList = styled.section`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.md};

    padding: 0 ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
`;


// #styled - Empty state
const EmptyState = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};

    padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};

    color: ${({ theme }) => theme.colors.textSecondary};
    text-align: center;
`;


// #component - My Schedule page
const MySchedule = () => {

    // #hook - Get My Schedule entries, loading and error
    const { entries, loading, error } = useMySchedule();

    // #auth - This page only applies once logged in
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {

        if (!user) {
            navigate("/login");
        }

    }, [user, navigate]);


    // #guard - Render nothing while redirecting away
    if (!user) {
        return null;
    }


    // #loading - Show loading message
    if (loading) {
        return <p>Loading My Schedule...</p>;
    }


    // #error - Show error message
    if (error) {
        return <p>Could not load My Schedule: {error}</p>;
    }


    return (

        <PageContainer>

            <TopBar />

            <Subtitle>
                {entries.length === 0
                    ? "No classes scheduled yet"
                    : `${entries.length} weekly class${entries.length === 1 ? "" : "es"}`}
            </Subtitle>

            {/* #empty - No classes yet */}
            {entries.length === 0 ? (

                <EmptyState>
                    <span>There's no class schedule yet.</span>
                </EmptyState>

            ) : (

                <ScheduleList>

                    {/* #map - Render every scheduled class */}
                    {entries.map((entry, index) => (
                        <ScheduleRow key={index} entry={entry} />
                    ))}

                </ScheduleList>

            )}

        </PageContainer>

    );

};

export default MySchedule;
