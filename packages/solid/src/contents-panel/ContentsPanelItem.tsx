/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ContentsPanelItemProps = JSX.IntrinsicElements['li'] & {
    href?: string;
    current?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function ContentsPanelItem(props: ContentsPanelItemProps) {
    const rest = omit(props, "href", "current", "class", "children");
    const itemClasses = () =>
        [
            "contents-panel__list-item",
            props.current ? "contents-panel__list-item--current" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <li class={itemClasses()} {...rest}>
            <a
                class="contents-panel__link govuk-link govuk-link--no-visited-state govuk-link--no-underline"
                href={props.href}
                aria-current={props.current ? "page" : undefined}
            >
                {props.children}
            </a>
        </li>
    );
}
