/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SideNavItemProps = JSX.IntrinsicElements['li'] & {
    href?: string;
    class?: string;
    children?: JSX.Element;
};

export default function SideNavItem(props: SideNavItemProps) {
    const rest = omit(props, "href", "class", "children");
    const classes = () =>
        ["side-nav__item", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <li class={classes()} {...rest}>
            <a class="govuk-link govuk-link--no-visited-state govuk-!-font-size-16 govuk-link--no-underline" href={props.href}>
                {props.children ?? ""}
            </a>
        </li>
    );
}
