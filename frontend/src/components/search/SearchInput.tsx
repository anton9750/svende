import styled from "styled-components";
import type { KeyboardEvent } from "react";

// #props - Controlled keyword field, submitted on Enter
interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

// #styled - Rounded search field wrapper
const InputWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};

    width: 100%;
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};

    background: #eeeeee;
    border-radius: ${({ theme }) => theme.borderRadius.full};
`;

// #styled - Magnifying glass icon
const IconWrapper = styled.span`
    display: flex;
    flex-shrink: 0;
    color: #8a8a8a;
`;

// #styled - Bare text input, styled by its wrapper
const Field = styled.input`
    flex: 1;

    border: none;
    background: none;
    outline: none;

    font-size: 0.9375rem;
    color: #000000;

    &::placeholder {
        color: #8a8a8a;
    }
`;

// #component - Keyword field for the Search page, submitted on Enter
const SearchInput = ({ value, onChange, onSubmit }: SearchInputProps) => {

    // #handler - Submit the current keyword when Enter is pressed
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            onSubmit();
        }
    };

    return (
        <InputWrapper>

            <IconWrapper>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
            </IconWrapper>

            <Field
                type="text"
                placeholder="Search classes"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={handleKeyDown}
            />

        </InputWrapper>
    );
};

export default SearchInput;
