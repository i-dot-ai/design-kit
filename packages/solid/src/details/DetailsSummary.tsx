/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type DetailsSummaryProps = JSX.IntrinsicElements['summary'] & {
    class?: string;
    children?: JSX.Element;
};

export default function DetailsSummary(props: DetailsSummaryProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-details__summary", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <summary class={classes()} {...rest}>
            <span class="govuk-details__summary-text">
                {props.children ?? ""}
            </span>
        </summary>
    );
}
