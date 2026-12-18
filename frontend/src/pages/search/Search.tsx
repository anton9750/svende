
import { useState } from "react";
import styled from "styled-components";

// #hook - Fetch search results (classes + trainers) from backend
import { useSearch } from "../../hooks/useSearch";

// #components - Smaller pieces making up this page
import SearchTopBar from "../../components/search/SearchTopBar";
import SearchInput from "../../components/search/SearchInput";
import TrainerCard from "../../components/search/TrainerCard";
import ClassCard from "../../components/popularClasses/ClassCard";

// #styled - Main page container
const PageContainer = styled.main`
    width: 100%;
    min-height: 100vh;

    background: #ffffff;
    color: #000000;
`;

// #styled - Content section
const ContentSection = styled.section`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.lg};

    padding: 0 ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg};
`;

// #styled - Small helper label above the search field
const InputLabel = styled.p`
    margin: 0 0 ${({ theme }) => theme.spacing.xs};

    font-size: 0.8125rem;
    color: ${({ theme }) => theme.colors.textSecondary};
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

// #styled - Trainer list
const TrainersList = styled.div`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.lg};
`;

// #component - Search page: keyword field, popular classes, popular trainers
const Search = () => {

    // #state - Text currently typed into the field
    const [keyword, setKeyword] = useState("");

    // #state - Keyword actually submitted (on Enter), the one the hook fetches for
    const [submittedQuery, setSubmittedQuery] = useState("");

    const { results, loading, error } = useSearch(submittedQuery);


    // #handler - Submit the typed keyword as the active search
    const handleSubmit = () => {
        setSubmittedQuery(keyword.trim());
    };


    return (

        <PageContainer>

            <SearchTopBar />

            <ContentSection>

                {/* #search - Keyword field */}
                <div>
                    <InputLabel>Enter keyword and press enter</InputLabel>

                    <SearchInput
                        value={keyword}
                        onChange={setKeyword}
                        onSubmit={handleSubmit}
                    />
                </div>


                {/* #loading - Show loading message */}
                {loading && <p>Loading search results...</p>}


                {/* #error - Show error message */}
                {error && <p>Could not load search results: {error}</p>}


                {/* #results - Classes and trainers */}
                {results && (
                    <>

                        {/* #classes - Popular classes section */}
                        <div>
                            <SectionTitle>Popular classes</SectionTitle>

                            <ClassesGrid>
                                {results.classes.map((exercise) => (
                                    <ClassCard
                                        key={exercise.id}
                                        exercise={exercise}
                                        rating={exercise.rating}
                                    />
                                ))}
                            </ClassesGrid>
                        </div>


                        {/* #trainers - Popular trainers section */}
                        <div>
                            <SectionTitle>Popular trainers</SectionTitle>

                            <TrainersList>
                                {results.trainers.map((trainer) => (
                                    <TrainerCard
                                        key={trainer.id}
                                        trainer={trainer}
                                    />
                                ))}
                            </TrainersList>
                        </div>

                    </>
                )}

            </ContentSection>

        </PageContainer>

    );
};

export default Search;
