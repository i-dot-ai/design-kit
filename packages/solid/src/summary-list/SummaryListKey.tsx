/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryListKeyProps = JSX.IntrinsicElements['dt'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryListKey(props: SummaryListKeyProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-list__key", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <dt class={classes()} {...rest}>
            {props.children ?? ""}
        </dt>
    );
}
