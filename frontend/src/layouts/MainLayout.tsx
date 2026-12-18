import { Outlet } from "react-router-dom";
import styled from "styled-components";

// #component - Hamburger menu, shared across every route
import NavMenu from "../components/layout/NavMenu";


// #styled - Pins the menu in the same corner on every page, above its content
const MenuOverlay = styled.div`
    position: fixed;
    z-index: 20;

    top: ${({ theme }) => theme.spacing.lg};
    right: ${({ theme }) => theme.spacing.lg};
`;


// #component - Shared chrome (the nav menu) wrapping every route's page
const MainLayout = () => {
    return (
        <>
            <MenuOverlay>
                <NavMenu />
            </MenuOverlay>

            <Outlet />
        </>
    );
};

export default MainLayout;