/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SelectProps = JSX.IntrinsicElements['select'] & {
    subtle?: boolean;
    error?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Select(props: SelectProps) {
    const rest = omit(props, "subtle", "error", "class", "children");
    const classes = () =>
        [
            "govuk-select",
            props.subtle ? "govuk-select--subtle" : "",
            props.error ? "govuk-select--error" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <select class={classes()} {...rest}>
            {props.children ?? ""}
        </select>
    );
}
