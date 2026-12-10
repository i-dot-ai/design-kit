/** @jsxImportSource @solidjs/web */
import { Footer } from "@i-dot-ai-npm/component-library-solid";

const links = [
    { text: "Accessibility statement", href: "#" },
    { text: "Sitemap", href: "#" },
    { text: "Cookies", href: "#" },
    { text: "Privacy", href: "#" },
    { text: "Contact the team", href: "#" },
];

export default function ExampleFooter() {
    return <Footer links={links} />;
}
