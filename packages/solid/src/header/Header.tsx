/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type HeaderProps = JSX.IntrinsicElements['div'] & {
    href?: string;
    class?: string;
    containerClasses?: string;
    children?: JSX.Element;
};

export default function Header(props: HeaderProps) {
    const rest = omit(props, "href", "class", "containerClasses", "children");
    const classes = () =>
        ["govuk-generic-header", props.class ?? ""].filter(Boolean).join(" ");
    const container = () =>
        ["govuk-generic-header__container", props.containerClasses || "govuk-width-container"].join(" ");

    return (
        <div class={classes()} {...rest}>
            <div class={container()}>
                <div class="govuk-generic-header__logo">
                    <a class="govuk-generic-header__homepage-link" href={props.href}>
                        {props.children ?? ""}
                    </a>
                </div>
            </div>
        </div>
    );
}
