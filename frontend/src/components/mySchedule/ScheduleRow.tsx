import styled from "styled-components";

import type { MyScheduleEntry } from "../../types/mySchedule.types";

interface ScheduleRowProps {
    entry: MyScheduleEntry;
}

// #styled - One booked class, laid out like a torn ticket stub
const Ticket = styled.div`
    position: relative;
    display: grid;
    grid-template-columns: 84px 1px 1fr;
    align-items: stretch;

    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    overflow: hidden;
`;

// #styled - Left stub: the time, on the accent color
const Stub = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;

    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.xs};

    background: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
`;

// #styled - The time itself
const Time = styled.span`
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.1;
`;

// #styled - The day, small and uppercase, under the time
const Day = styled.span`
    font-size: 0.625rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.85;
`;

// #styled - Perforated divider between the stub and the class name,
// with two notches cut into the ticket's top and bottom edge
const Perforation = styled.div`
    position: relative;

    background-image: linear-gradient(
        ${({ theme }) => theme.colors.border} 60%,
        transparent 0%
    );
    background-position: left;
    background-size: 1px 8px;
    background-repeat: repeat-y;

    &::before,
    &::after {
        content: "";
        position: absolute;
        left: -6px;

        width: 12px;
        height: 12px;

        background: ${({ theme }) => theme.colors.background};
        border-radius: 50%;
    }

    &::before {
        top: -6px;
    }

    &::after {
        bottom: -6px;
    }
`;

// #styled - Right side: class name and the trainer running it
const Details = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.xs};

    padding: ${({ theme }) => theme.spacing.md};
`;

// #styled - Class name
const ClassName = styled.h2`
    margin: 0;

    font-size: 1rem;
    font-weight: 600;

    color: ${({ theme }) => theme.colors.text};
`;

// #styled - Trainer tag
const Tag = styled.span`
    align-self: flex-start;

    padding: 2px ${({ theme }) => theme.spacing.sm};

    background: ${({ theme }) => theme.colors.surfaceLight};
    border-radius: ${({ theme }) => theme.borderRadius.full};

    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.colors.success};
`;

// #component - Single scheduled class, styled as a ticket stub
const ScheduleRow = ({ entry }: ScheduleRowProps) => {

    return (
        <Ticket>

            <Stub>
                <Time>{entry.time}</Time>
                <Day>{entry.day}</Day>
            </Stub>

            <Perforation />

            <Details>
                <ClassName>{entry.className}</ClassName>
                <Tag>{entry.trainerName}</Tag>
            </Details>

        </Ticket>
    );
};

export default ScheduleRow;
