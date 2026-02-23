export type Project = {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    images: string[];
    mainImage: string;
    tags: string[];
    liveLink: string;
    codeLink: string;
    role: string;
    stack: string[];
};

export const projects: Project[] = [
    {
        id: "product-landing-page",
        title: "Product Landing Page",
        description: "High-converting marketing page with fast load speed and clear CTA architecture.",
        longDescription: "A comprehensive landing page designed for a SaaS product, focusing on high conversion rates and performance. The architecture was built to guide users through a clear narrative, ending with a strong call-to-action.",
        mainImage: "/images/me.jpg",
        images: ["/images/me.jpg", "/images/ken1.jpg", "/images/Ekene.jpg"],
        tags: ["Landing Page", "SaaS", "UX"],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        liveLink: "https://example.com",
        codeLink: "https://github.com/example",
        role: "Lead Frontend Engineer",
    },
    {
        id: "client-dashboard",
        title: "Client Dashboard",
        description: "Data-driven dashboard interface focused on readability, decision support, and consistency.",
        longDescription: "Complex data visualization platform for enterprise clients. Built with a focus on ease of use and consistent design patterns across dynamic data views.",
        mainImage: "/images/ken1.jpg",
        images: ["/images/ken1.jpg", "/images/me.jpg", "/images/Ekene.jpg"],
        tags: ["Dashboard", "Enterprise", "B2B"],
        stack: ["React", "D3.js", "Design Systems", "Charts"],
        liveLink: "https://example.com",
        codeLink: "https://github.com/example",
        role: "UI/UX Developer",
    },
    {
        id: "ecommerce-experience",
        title: "E-commerce Experience",
        description: "Conversion-first storefront design and frontend architecture for fast browsing and checkout.",
        longDescription: "A modern e-commerce platform built for speed and accessibility. Features an optimized checkout flow and a responsive product discovery experience.",
        mainImage: "/images/Ekene.jpg",
        images: ["/images/Ekene.jpg", "/images/me.jpg", "/images/ken1.jpg"],
        tags: ["E-commerce", "Conversion", "Performance"],
        stack: ["Next.js", "Shopify API", "Performance Optimization", "Accessibility"],
        liveLink: "https://example.com",
        codeLink: "https://github.com/example",
        role: "Frontend Architect",
    },
];
