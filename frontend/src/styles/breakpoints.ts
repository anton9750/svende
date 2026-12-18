// #breakpoints - Responsive screen sizes

export const breakpoints = {
    mobile: "480px",
    tablet: "768px",
    laptop: "1024px",
    desktop: "1440px",
};

// #media - Reusable media queries

export const media = {
    mobile: `@media (min-width: ${breakpoints.mobile})`,
    tablet: `@media (min-width: ${breakpoints.tablet})`,
    laptop: `@media (min-width: ${breakpoints.laptop})`,
    desktop: `@media (min-width: ${breakpoints.desktop})`,
};