
import { createGlobalStyle } from "styled-components";

// #global - Styles shared across the entire application

export const GlobalStyle = createGlobalStyle`

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html {
        scroll-behavior: smooth;
    }

    body {
        background: white;
        color: black;

        font-family: Arial, Helvetica, sans-serif;

        min-width: 320px;

        overflow-x: hidden;
    }

    

    button,
    input,
    textarea,
    select {
        font: inherit;
    }

    button {
        cursor: pointer;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    img {
        display: block;
        max-width: 100%;
    }

    #root {
        background: white;
    }
`;
