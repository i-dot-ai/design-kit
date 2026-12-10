/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryCardTitleWrapperProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryCardTitleWrapper(props: SummaryCardTitleWrapperProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-card__title-wrapper", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
