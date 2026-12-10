/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryCardContentProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryCardContent(props: SummaryCardContentProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-card__content", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
