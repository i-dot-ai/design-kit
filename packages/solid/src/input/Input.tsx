/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type InputProps = Omit<JSX.IntrinsicElements['input'], 'width'> & {
    error?: boolean;
    extraLetterSpacing?: boolean;
    subtle?: boolean;
    width?: 2 | 3 | 4 | 5 | 10 | 20 | 30;
    class?: string;
};

export default function Input(props: InputProps) {
    const rest = omit(props, "error", "extraLetterSpacing", "subtle", "width", "class");
    const classes = () =>
        [
            "govuk-input",
            props.error ? "govuk-input--error" : "",
            props.extraLetterSpacing ? "govuk-input--extra-letter-spacing" : "",
            props.subtle ? "govuk-input--subtle" : "",
            (props.width ? { 2: "govuk-input--width-2", 3: "govuk-input--width-3", 4: "govuk-input--width-4", 5: "govuk-input--width-5", 10: "govuk-input--width-10", 20: "govuk-input--width-20", 30: "govuk-input--width-30" }[props.width] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <input class={classes()} type="text" {...rest} />
    );
}
