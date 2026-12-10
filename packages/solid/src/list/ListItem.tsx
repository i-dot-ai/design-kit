/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ListItemProps = JSX.IntrinsicElements['li'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ListItem(props: ListItemProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-list-item", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <li class={classes()} {...rest}>
            {props.children ?? ""}
        </li>
    );
}
