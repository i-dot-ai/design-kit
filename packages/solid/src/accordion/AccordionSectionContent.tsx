/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type AccordionSectionContentProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function AccordionSectionContent(props: AccordionSectionContentProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-accordion__section-content", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
