
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

// #hook - Fetch Schedule data
import { useSchedule } from "../../hooks/useSchedule";

// #context - Schedule is a logged-out-only page
import { useAuth } from "../../context/AuthContext";

// #components - Schedule page components
import ScheduleHero from "../../components/schedule/ScheduleHero";
import TrainerProfile from "../../components/schedule/TrainerProfile";


// #styled - Main page container
const PageContainer = styled.main`
    width: 100%;
    min-height: 100vh;

    background: #ffffff;
    color: #000000;
`;


// #styled - Schedule content section
const ContentSection = styled.section`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.xl};

    padding: ${({ theme }) => theme.spacing.lg};
`;


// #styled - One labeled block (Schedule, Trainer, ...)
const Block = styled.div`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.md};
`;


// #styled - Schedule / Trainer heading
const SectionTitle = styled.h1`
    margin: 0;

    font-size: 1.5rem;
    font-weight: 700;

    color: #000000;
`;


// #component - Schedule page
const Schedule = () => {

    // #hook - Get Schedule data, loading and error
    const { schedule, loading, error } = useSchedule();

    // #auth - This page only applies before logging in
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {

        if (user) {
            navigate("/profile");
        }

    }, [user, navigate]);


    // #guard - Render nothing while redirecting away
    if (user) {
        return null;
    }


    return (

        <PageContainer>

            {/* #hero - Main Schedule image and Sign up button. Shown no
                matter what the backend/Sanity fetch below does, so Sign up
                is always reachable. */}
            <ScheduleHero image={schedule?.heroImage ?? null} />


            {/* #loading - Show loading message */}
            {loading && <p>Loading Schedule...</p>}


            {/* #error - Show error message */}
            {error && <p>Could not load Schedule: {error}</p>}


            {/* #content - Schedule information */}
            {!loading && !error && schedule && (

                <ContentSection>

                    {/* #schedule - Schedule heading and page title */}
                    <Block>
                        <SectionTitle>
                            {schedule.title}
                        </SectionTitle>
                    </Block>


                    {/* #trainer - Trainer heading and information */}
                    {schedule.trainer && (
                        <Block>
                            <SectionTitle>
                                Trainer
                            </SectionTitle>

                            <TrainerProfile trainer={schedule.trainer} />
                        </Block>
                    )}

                </ContentSection>

            )}

        </PageContainer>

    );

};

export default Schedule;
