/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ErrorMessageProps = JSX.IntrinsicElements['p'] & {
    visuallyHiddenText?: string;
    class?: string;
    children?: JSX.Element;
};

export default function ErrorMessage(props: ErrorMessageProps) {
    const rest = omit(props, "visuallyHiddenText", "class", "children");
    const classes = () =>
        ["govuk-error-message", props.class ?? ""].filter(Boolean).join(" ");
    const hiddenText = () => props.visuallyHiddenText ?? "Error";

    return (
        <p class={classes()} {...rest}>
            {hiddenText() ? (
                <span class="govuk-visually-hidden">{hiddenText()}:</span>
            ) : null}{" "}
            {props.children ?? ""}
        </p>
    );
}
