/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type AccordionSectionSummaryProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function AccordionSectionSummary(props: AccordionSectionSummaryProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-accordion__section-summary govuk-body", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
