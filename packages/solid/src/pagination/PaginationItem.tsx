/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PaginationItemProps = JSX.IntrinsicElements['a'] & {
    current?: boolean;
    ellipsis?: boolean;
    ariaLabel?: string;
    class?: string;
    children?: JSX.Element;
};

export default function PaginationItem(props: PaginationItemProps) {
    const rest = omit(props, "current", "ellipsis", "ariaLabel", "class", "children");

    return (
        <Show
            when={!props.ellipsis}
            fallback={
                <li class="govuk-pagination__item govuk-pagination__item--ellipsis">
                    {props.children ?? "⋯"}
                </li>
            }
        >
            <li class={["govuk-pagination__item", props.current ? "govuk-pagination__item--current" : ""].filter(Boolean).join(" ")}>
                <a
                    class={["govuk-link govuk-pagination__link", props.class ?? ""].filter(Boolean).join(" ")}
                    aria-label={props.ariaLabel}
                    aria-current={props.current ? "page" : undefined}
                    {...rest}
                >
                    {props.children ?? ""}
                </a>
            </li>
        </Show>
    );
}
