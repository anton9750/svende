
import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

// #context - Client-side login/signup
import { useAuth } from "../../context/AuthContext";

// #styled - Main page container
const PageContainer = styled.main`
    display: flex;
    flex-direction: column;

    width: 100%;
    min-height: 100vh;

    padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg};

    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
`;

// #styled - Page title
const Title = styled.h1`
    margin: 0 0 ${({ theme }) => theme.spacing.xl};

    font-size: 1.5rem;
    font-weight: 700;
`;

// #styled - Login form
const Form = styled.form`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.md};

    max-width: 360px;
`;

// #styled - Text input, shared by username and password
const Input = styled.input`
    padding: ${({ theme }) => theme.spacing.md};

    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};

    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;

    &::placeholder {
        color: ${({ theme }) => theme.colors.textSecondary};
    }
`;

// #styled - Submit button
const SubmitButton = styled.button`
    padding: ${({ theme }) => theme.spacing.md};

    background: ${({ theme }) => theme.colors.primary};
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.md};

    color: #ffffff;
    font-size: 1rem;
    font-weight: 600;

    cursor: pointer;

    &:hover {
        background: ${({ theme }) => theme.colors.primaryHover};
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

// #styled - Error message
const ErrorText = styled.p`
    margin: 0;

    color: ${({ theme }) => theme.colors.danger};
    font-size: 0.875rem;
`;

// #component - Login page. Logging in with a username that doesn't exist
// yet creates it on the spot (this doubles as sign up), then lands on the
// static profile page.
const Login = () => {

    const { login } = useAuth();
    const navigate = useNavigate();

    // #state - Controlled form fields
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // #state - Error from the last submit attempt, and whether one is in flight
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);


    // #handler - Submit the login/signup form
    const handleSubmit = async (event: FormEvent) => {

        event.preventDefault();
        setError(null);
        setSubmitting(true);

        try {

            await login(username, password);
            navigate("/profile");

        } catch (submitError) {

            setError(
                submitError instanceof Error
                    ? submitError.message
                    : "Login failed"
            );

        } finally {

            setSubmitting(false);

        }

    };


    return (

        <PageContainer>

            <Title>Log in</Title>

            <Form onSubmit={handleSubmit}>

                <Input
                    type="text"
                    placeholder="Username"
                    autoComplete="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />

                <Input
                    type="password"
                    placeholder="Password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                {/* #error - Show error message */}
                {error && <ErrorText>{error}</ErrorText>}

                <SubmitButton type="submit" disabled={submitting}>
                    {submitting ? "Logging in..." : "Login"}
                </SubmitButton>

            </Form>

        </PageContainer>

    );

};

export default Login;
