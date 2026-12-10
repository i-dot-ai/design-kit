/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type AccordionSectionHeaderProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function AccordionSectionHeader(props: AccordionSectionHeaderProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-accordion__section-header", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
