/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryListActionsProps = JSX.IntrinsicElements['dd'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SummaryListActions(props: SummaryListActionsProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-summary-list__actions", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <dd class={classes()} {...rest}>
            {props.children ?? ""}
        </dd>
    );
}
