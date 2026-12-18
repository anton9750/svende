import styled from "styled-components";

interface HeroProps {
    image: string | null;
}

// #styled - Heading shown on the white background, above the hero image
const Caption = styled.div`
    padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg} 0;

    color: #000000;
`;

// #styled - Hero heading
const Title = styled.h1`
    margin: 0;

    font-size: 2rem;
    font-weight: 700;
`;

// #styled - Large hero image section
const Section = styled.section`
    position: relative;

    width: 100%;
    height: 40vh;
    height: 40svh;

    margin: 0 0 ${({ theme }) => theme.spacing.lg};

    overflow: hidden;
`;

// #styled - Hero image
const Image = styled.img`
    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;
`;

// #component - Page heading and large hero image
const Hero = ({ image }: HeroProps) => {

    return (
        <>
            <Caption>
                <Title>Popular Classes</Title>
            </Caption>

            <Section>
                <Image
                    src={image ?? ""}
                    alt="Aerobics class"
                />
            </Section>
        </>
    );
};

export default Hero;
