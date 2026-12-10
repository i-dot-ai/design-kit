/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryListValueProps = JSX.IntrinsicElements['dd'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryListValue(props: SummaryListValueProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-list__value", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <dd class={classes()} {...rest}>
            {props.children ?? ""}
        </dd>
    );
}
