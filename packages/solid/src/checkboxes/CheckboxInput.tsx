/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CheckboxInputProps = JSX.IntrinsicElements['input'] & {
    class?: string;
};

export default function CheckboxInput(props: CheckboxInputProps) {
    const rest = omit(props, "class");
    const classes = () =>
        ["govuk-checkboxes__input", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <input class={classes()} type="checkbox" {...rest} />
    );
}
