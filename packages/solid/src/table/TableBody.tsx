/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableBodyProps = JSX.IntrinsicElements['tbody'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TableBody(props: TableBodyProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-table__body", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <tbody class={classes()} {...rest}>
            {props.children ?? ""}
        </tbody>
    );
}
