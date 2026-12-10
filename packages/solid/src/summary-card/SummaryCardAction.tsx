/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryCardActionProps = JSX.IntrinsicElements['li'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryCardAction(props: SummaryCardActionProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-card__action", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <li class={classes()} {...rest}>
            {props.children ?? ""}
        </li>
    );
}
