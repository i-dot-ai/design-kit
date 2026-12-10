/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TextareaProps = JSX.IntrinsicElements['textarea'] & {
    error?: boolean;
    subtle?: boolean;
    value?: string;
    class?: string;
};

export default function Textarea(props: TextareaProps) {
    const rest = omit(props, "error", "subtle", "value", "class");
    const classes = () =>
        [
            "govuk-textarea",
            props.error ? "govuk-textarea--error" : "",
            props.subtle ? "govuk-textarea--subtle" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <textarea class={classes()} {...rest}>{props.value ?? ""}</textarea>
    );
}
