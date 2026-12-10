/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SummaryListProps = JSX.IntrinsicElements['dl'] & {
    noBorder?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function SummaryList(props: SummaryListProps) {
    const rest = omit(props, "noBorder", "class", "children");
    const classes = () =>
        [
            "govuk-summary-list",
            props.noBorder ? "govuk-summary-list--no-border" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <dl class={classes()} {...rest}>
            {props.children ?? ""}
        </dl>
    );
}
