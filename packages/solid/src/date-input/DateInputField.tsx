/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type DateInputFieldProps = JSX.IntrinsicElements['input'] & {
    width?: 2 | 3 | 4;
    class?: string;
};

export default function DateInputField(props: DateInputFieldProps) {
    const rest = omit(props, "width", "class");
    const classes = () =>
        [
            "govuk-input govuk-date-input__input",
            (props.width ? { 2: "govuk-input--width-2", 3: "govuk-input--width-3", 4: "govuk-input--width-4" }[props.width] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <input class={classes()} type="text" inputmode="numeric" {...rest} />
    );
}
