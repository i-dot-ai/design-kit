/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ErrorSummaryTitleProps = JSX.IntrinsicElements['h2'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ErrorSummaryTitle(props: ErrorSummaryTitleProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-error-summary__title", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h2 class={classes()} {...rest}>
            {props.children ?? ""}
        </h2>
    );
}
