/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryCardActionsProps = JSX.IntrinsicElements['div'] & JSX.IntrinsicElements['ul'] & {
    /** Render as a single-action wrapper (`<div>`) instead of a list (`<ul>`).
     *  govuk uses a div for exactly one action and a ul for multiple. */
    single?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function SummaryCardActions(props: SummaryCardActionsProps) {
    const rest = omit(props, "single", "class", "children");
    const classes = () =>
        ["govuk-summary-card__actions", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <Show
            when={props.single}
            fallback={<ul class={classes()} {...rest}>{props.children ?? ""}</ul>}
        >
            <div class={classes()} {...rest}>{props.children ?? ""}</div>
        </Show>
    );
}
