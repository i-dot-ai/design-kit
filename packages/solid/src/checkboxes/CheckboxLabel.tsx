/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CheckboxLabelProps = JSX.IntrinsicElements['label'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CheckboxLabel(props: CheckboxLabelProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-label govuk-checkboxes__label", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <label class={classes()} {...rest}>
            {props.children ?? ""}
        </label>
    );
}
