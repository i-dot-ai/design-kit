/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryCardTitleProps = JSX.IntrinsicElements['h2'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryCardTitle(props: SummaryCardTitleProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-card__title", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h2 class={classes()} {...rest}>
            {props.children ?? ""}
        </h2>
    );
}
