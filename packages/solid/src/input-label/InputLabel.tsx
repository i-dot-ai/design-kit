/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type InputLabelProps = JSX.IntrinsicElements['label'] & {
    size?: "small" | "medium" | "large" | "xl";
    class?: string;
    children?: JSX.Element;
};

export default function InputLabel(props: InputLabelProps) {
    const rest = omit(props, "size", "class", "children");
    const classes = () =>
        [
            "govuk-label",
            (props.size ? { "small": "govuk-label--s", "medium": "govuk-label--m", "large": "govuk-label--l", "xl": "govuk-label--xl" }[props.size] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <label class={classes()} {...rest}>
            {props.children ?? ""}
        </label>
    );
}
