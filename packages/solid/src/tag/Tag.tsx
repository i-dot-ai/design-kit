/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TagProps = JSX.IntrinsicElements['strong'] & {
    colour?: "grey" | "green" | "teal" | "turquoise" | "blue" | "light-blue" | "purple" | "magenta" | "pink" | "red" | "orange" | "yellow";
    class?: string;
    children?: JSX.Element;
};

export default function Tag(props: TagProps) {
    const rest = omit(props, "colour", "class", "children");
    const classes = () =>
        [
            "govuk-tag",
            (props.colour ? { "grey": "govuk-tag--grey", "green": "govuk-tag--green", "teal": "govuk-tag--teal", "turquoise": "govuk-tag--turquoise", "blue": "govuk-tag--blue", "light-blue": "govuk-tag--light-blue", "purple": "govuk-tag--purple", "magenta": "govuk-tag--magenta", "pink": "govuk-tag--pink", "red": "govuk-tag--red", "orange": "govuk-tag--orange", "yellow": "govuk-tag--yellow" }[props.colour] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <strong class={classes()} {...rest}>
            {props.children ?? ""}
        </strong>
    );
}
