/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type LanguageNavigationProps = JSX.IntrinsicElements['nav'] & {
    ariaLabel?: string;
    class?: string;
    children?: JSX.Element;
};

export default function LanguageNavigation(props: LanguageNavigationProps) {
    const rest = omit(props, "ariaLabel", "class", "children");
    const classes = () =>
        ["govuk-language-navigation", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <nav class={classes()} aria-label={props.ariaLabel ?? "Language"} {...rest}>
            <ul class="govuk-language-navigation__list">
                {props.children}
            </ul>
        </nav>
    );
}
