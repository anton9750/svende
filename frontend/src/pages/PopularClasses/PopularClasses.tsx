
import styled from "styled-components";

// #hook - Import popular classes data
import { usePopularClasses } from "../../hooks/usePopularClasses";

// #components - Smaller pieces making up this page
import TopBar from "../../components/popularClasses/TopBar";
import Hero from "../../components/popularClasses/Hero";
import ClassCard from "../../components/popularClasses/ClassCard";


// #styled - Main page container
const PageContainer = styled.main`
    width: 100%;
    min-height: 100vh;

    background: #ffffff;
    color: ${({ theme }) => theme.colors.text};
`;


// #styled - Content section
const ClassesSection = styled.section`
    padding: ${({ theme }) => theme.spacing.lg};
`;


// #styled - Section heading
const SectionTitle = styled.h2`
    margin: 0 0 ${({ theme }) => theme.spacing.md};

    font-size: 1.125rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
`;


// #styled - Three class cards
const ClassesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);

    gap: ${({ theme }) => theme.spacing.sm};
`;


// #component - Popular classes page
const PopularClasses = () => {

    const { popularClasses, loading, error } = usePopularClasses();


    // #loading - Show loading message
    if (loading) {
        return <p>Loading classes...</p>;
    }


    // #error - Show error message
    if (error) {
        return <p>Could not load classes: {error}</p>;
    }


    // #data - Find aerobics for the hero image
    const aerobics = popularClasses.find(
        (exercise) => exercise.name.toLowerCase() === "aerobics"
    );


    return (

        <PageContainer>

            <TopBar />

            {/* #hero - Large aerobics image */}
            {aerobics && <Hero image={aerobics.image} />}


            {/* #classes - Popular classes section */}
            <ClassesSection>

                <SectionTitle>
                    Classes for you
                </SectionTitle>


                {/* #grid - Display all three classes */}
                <ClassesGrid>

                    {popularClasses.map((exercise) => (
                        <ClassCard
                            key={exercise.id}
                            exercise={exercise}
                            rating={exercise.rating}
                        />
                    ))}

                </ClassesGrid>

            </ClassesSection>

        </PageContainer>

    );
};

export default PopularClasses;
