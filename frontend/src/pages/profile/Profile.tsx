
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

// #context - Logged-in user and logout action
import { useAuth } from "../../context/AuthContext";

// #styled - Main page container, a green gradient backdrop
const PageContainer = styled.main`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    min-height: 100vh;

    padding: ${({ theme }) => theme.spacing.xl};

    background: linear-gradient(
        160deg,
        ${({ theme }) => theme.colors.primary} 0%,
        ${({ theme }) => theme.colors.primaryHover} 55%,
        ${({ theme }) => theme.colors.background} 100%
    );
`;

// #styled - Frosted card holding the nav list
const Card = styled.div`
    width: 100%;
    max-width: 320px;

    padding: ${({ theme }) => theme.spacing.xl};

    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: ${({ theme }) => theme.borderRadius.lg};

    backdrop-filter: blur(10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
`;

// #styled - Stacked navigation list
const NavList = styled.nav`
    display: flex;
    flex-direction: column;

    gap: ${({ theme }) => theme.spacing.md};
`;

// #styled - A page link, styled like the ones in the burger menu
const NavItem = styled(Link)`
    padding: ${({ theme }) => theme.spacing.md};

    background: rgba(255, 255, 255, 0.08);
    border-radius: ${({ theme }) => theme.borderRadius.md};

    font-size: 1.25rem;
    font-weight: 600;
    color: #ffffff;
    text-decoration: none;

    transition: background 0.15s ease, transform 0.15s ease;

    &:hover {
        background: rgba(255, 255, 255, 0.18);
        transform: translateX(4px);
    }
`;

// #styled - Divider between the page links and Log out
const Divider = styled.hr`
    margin: ${({ theme }) => theme.spacing.sm} 0;

    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.25);
`;

// #styled - Log out, visually distinct from the nav links above
const LogoutButton = styled.button`
    padding: ${({ theme }) => theme.spacing.md};

    background: rgba(0, 0, 0, 0.2);
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.md};

    font-size: 1.25rem;
    font-weight: 600;
    color: #ffffff;
    text-align: left;
    cursor: pointer;

    transition: background 0.15s ease;

    &:hover {
        background: rgba(0, 0, 0, 0.35);
    }
`;

// #component - Static profile page: a short navigation list plus Log out
const Profile = () => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();


    // #guard - Send anyone who isn't logged in back to the login page
    useEffect(() => {

        if (!user) {
            navigate("/login");
        }

    }, [user, navigate]);


    // #handler - Clear the session and return to the homepage
    const handleLogout = () => {
        logout();
        navigate("/");
    };


    // #guard - Render nothing while redirecting (or before rehydration finishes)
    if (!user) {
        return null;
    }


    return (

        <PageContainer>

            <Card>

                <NavList>

                    <NavItem to="/">Home</NavItem>

                    <NavItem to="/search">Search</NavItem>

                    <NavItem to="/my-schedule">My Schedule</NavItem>

                    <Divider />

                    <LogoutButton type="button" onClick={handleLogout}>
                        Log out
                    </LogoutButton>

                </NavList>

            </Card>

        </PageContainer>

    );

};

export default Profile;
