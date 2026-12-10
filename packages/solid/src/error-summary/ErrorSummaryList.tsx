/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ErrorSummaryListProps = JSX.IntrinsicElements['ul'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ErrorSummaryList(props: ErrorSummaryListProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-list govuk-error-summary__list", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <ul class={classes()} {...rest}>
            {props.children ?? ""}
        </ul>
    );
}
