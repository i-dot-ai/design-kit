/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type RadioLabelProps = JSX.IntrinsicElements['label'] & {
    class?: string;
    children?: JSX.Element;
};

export default function RadioLabel(props: RadioLabelProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-label govuk-radios__label", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <label class={classes()} {...rest}>
            {props.children ?? ""}
        </label>
    );
}
