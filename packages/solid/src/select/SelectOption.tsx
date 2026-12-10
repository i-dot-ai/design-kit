/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SelectOptionProps = JSX.IntrinsicElements['option'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SelectOption(props: SelectOptionProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <option class={classes()} {...rest}>
            {props.children ?? ""}
        </option>
    );
}
