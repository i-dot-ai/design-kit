/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableRowProps = JSX.IntrinsicElements['tr'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TableRow(props: TableRowProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-table__row", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <tr class={classes()} {...rest}>
            {props.children ?? ""}
        </tr>
    );
}
