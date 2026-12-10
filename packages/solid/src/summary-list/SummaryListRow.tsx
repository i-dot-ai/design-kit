/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryListRowProps = JSX.IntrinsicElements['div'] & {
    noActions?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function SummaryListRow(props: SummaryListRowProps) {
    const rest = omit(props, "noActions", "class", "children");
    const classes = () =>
        [
            "govuk-summary-list__row",
            props.noActions ? "govuk-summary-list__row--no-actions" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
