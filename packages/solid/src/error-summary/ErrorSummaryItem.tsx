/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ErrorSummaryItemProps = JSX.IntrinsicElements['a'] & {
    href?: string;
    class?: string;
    children?: JSX.Element;
};

export default function ErrorSummaryItem(props: ErrorSummaryItemProps) {
    const rest = omit(props, "href", "class", "children");

    return (
        <li>
            <Show when={props.href !== undefined} fallback={props.children ?? ""}>
                <a href={props.href} class={props.class} {...rest}>
                    {props.children ?? ""}
                </a>
            </Show>
        </li>
    );
}
