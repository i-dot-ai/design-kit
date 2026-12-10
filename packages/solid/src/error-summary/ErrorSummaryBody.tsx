/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ErrorSummaryBodyProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ErrorSummaryBody(props: ErrorSummaryBodyProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-error-summary__body", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
