/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type RadioInputProps = JSX.IntrinsicElements['input'] & {
    class?: string;
};

export default function RadioInput(props: RadioInputProps) {
    const rest = omit(props, "class");
    const classes = () =>
        ["govuk-radios__input", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <input class={classes()} type="radio" {...rest} />
    );
}
