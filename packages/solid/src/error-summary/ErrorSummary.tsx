/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ErrorSummaryProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ErrorSummary(props: ErrorSummaryProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-error-summary", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} data-module="govuk-error-summary" {...rest}>
            <div role="alert">
                {props.children ?? ""}
            </div>
        </div>
    );
}
