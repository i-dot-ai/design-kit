/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type AccordionSectionHeadingProps = JSX.IntrinsicElements['span'] & {
    class?: string;
    children?: JSX.Element;
};

export default function AccordionSectionHeading(props: AccordionSectionHeadingProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-accordion__section-button", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h2 class="govuk-accordion__section-heading">
            <span class={classes()} {...rest}>
                {props.children ?? ""}
            </span>
        </h2>
    );
}
