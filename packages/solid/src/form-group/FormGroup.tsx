/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type FormGroupProps = JSX.IntrinsicElements['div'] & {
    inline?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function FormGroup(props: FormGroupProps) {
    const rest = omit(props, "inline", "class", "children");
    const classes = () =>
        [
            "govuk-form-group",
            props.inline ? "govuk-form-group--inline" : "",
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
