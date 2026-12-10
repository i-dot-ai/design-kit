/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type FieldsetProps = JSX.IntrinsicElements['fieldset'] & {
    class?: string;
    children?: JSX.Element;
};

export default function Fieldset(props: FieldsetProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-fieldset", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <fieldset class={classes()} {...rest}>
            {props.children ?? ""}
        </fieldset>
    );
}
