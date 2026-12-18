
import { useState } from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";

// #context - Logged-in user and logout action
import { useAuth } from "../../context/AuthContext";

// #props - Optional styling hook for the wrapper
interface NavMenuProps {
    className?: string;
}


// #data - Pages always reachable from the menu, regardless of login state
const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/popular-classes", label: "Popular Classes" },
    { to: "/search", label: "Search" },
];


// #styled - Wrapper
const MenuWrapper = styled.div`
    position: relative;
`;


// #styled - Hamburger button
const IconButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 36px;
    height: 36px;

    background: rgba(0, 0, 0, 0.45);
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.full};
    padding: 0;

    color: #ffffff;
    cursor: pointer;
`;


// #styled - Dropdown menu
const Dropdown = styled.nav`
    position: absolute;
    z-index: 10;

    top: calc(100% + ${({ theme }) => theme.spacing.sm});
    right: 0;

    display: flex;
    flex-direction: column;

    min-width: 180px;

    background: #ffffff;
    border-radius: ${({ theme }) => theme.borderRadius.md};

    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
    overflow: hidden;
`;


// #styled - Navigation links
const DropdownLink = styled(NavLink)`
    padding: ${({ theme }) => theme.spacing.md};

    font-size: 0.9375rem;
    font-weight: 600;

    color: #000000;
    text-decoration: none;

    &.active {
        color: ${({ theme }) => theme.colors.primary};
    }

    &:hover {
        background: #f2f2f2;
    }
`;


// #styled - "Log out" action, visually identical to the link items above
const DropdownButton = styled.button`
    width: 100%;

    padding: ${({ theme }) => theme.spacing.md};

    background: none;
    border: none;
    text-align: left;

    font-size: 0.9375rem;
    font-weight: 600;

    color: #000000;
    cursor: pointer;

    &:hover {
        background: #f2f2f2;
    }
`;


// #component - Navigation menu
const NavMenu = ({ className }: NavMenuProps) => {

    // #state - Controls whether the dropdown is visible
    const [isOpen, setIsOpen] = useState(false);

    // #auth - Logged-in user and logout action
    const { user, logout } = useAuth();


    // #function - Toggle menu visibility
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };


    // #function - Close menu
    const closeMenu = () => {
        setIsOpen(false);
    };


    return (

        <MenuWrapper className={className}>

            {/* #button - Toggle dropdown */}
            <IconButton
                type="button"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                onClick={toggleMenu}
            >

                {/* #icon - Hamburger lines when closed, X when open */}
                {isOpen ? (

                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="6" y1="6" x2="18" y2="18" />
                        <line x1="18" y1="6" x2="6" y2="18" />
                    </svg>

                ) : (

                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="4" y1="7" x2="20" y2="7" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="17" x2="20" y2="17" />
                    </svg>

                )}

            </IconButton>


            {/* #conditional - Only render dropdown when open */}
            {isOpen && (

                <Dropdown>

                    {/* #map - Render navigation links */}
                    {NAV_LINKS.map((link) => (

                        <DropdownLink
                            key={link.to}
                            to={link.to}
                            end={link.to === "/"}
                            onClick={closeMenu}
                        >
                            {link.label}
                        </DropdownLink>

                    ))}


                    {/* #guest - Schedule only applies before you're logged in */}
                    {!user && (
                        <DropdownLink to="/schedule" onClick={closeMenu}>
                            Schedule
                        </DropdownLink>
                    )}


                    {/* #auth - Only reachable once logged in */}
                    {user && (
                        <DropdownLink to="/my-schedule" onClick={closeMenu}>
                            My Schedule
                        </DropdownLink>
                    )}


                    {/* #auth - Only reachable once logged in */}
                    {user && (
                        <DropdownLink to="/profile" onClick={closeMenu}>
                            My Profile
                        </DropdownLink>
                    )}


                    {/* #auth - "Log in" when logged out, "Log out" when logged in */}
                    {user ? (

                        <DropdownButton
                            type="button"
                            onClick={() => {
                                logout();
                                closeMenu();
                            }}
                        >
                            Log out
                        </DropdownButton>

                    ) : (

                        <DropdownLink to="/login" onClick={closeMenu}>
                            Log in
                        </DropdownLink>

                    )}

                </Dropdown>

            )}

        </MenuWrapper>

    );

};

export default NavMenu;
