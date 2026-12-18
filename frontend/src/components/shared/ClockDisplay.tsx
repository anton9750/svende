import styled from "styled-components";

// #hook - Live current time
import { useCurrentTime } from "../../hooks/useCurrentTime";

interface ClockDisplayProps {
    className?: string;
}

// #styled - Current time text
const TimeText = styled.span`
    font-size: 0.8125rem;
    font-weight: 600;
    color: #000000;
`;

// #component - Shows the current time, updated every second
const ClockDisplay = ({ className }: ClockDisplayProps) => {

    const now = useCurrentTime();

    return (
        <TimeText className={className}>
            {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </TimeText>
    );
};

export default ClockDisplay;
