/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type RadiosProps = JSX.IntrinsicElements['div'] & {
    inline?: boolean;
    small?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Radios(props: RadiosProps) {
    const rest = omit(props, "inline", "small", "class", "children");
    const classes = () =>
        [
            "govuk-radios",
            props.inline ? "govuk-radios--inline" : "",
            props.small ? "govuk-radios--small" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} data-module="govuk-radios" {...rest}>
            {props.children ?? ""}
        </div>
    );
}
