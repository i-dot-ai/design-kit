/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableCellProps = JSX.IntrinsicElements['td'] & {
    numeric?: boolean;
    stretch?: boolean;
    noWrap?: boolean;
    small?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function TableCell(props: TableCellProps) {
    const rest = omit(props, "numeric", "stretch", "noWrap", "small", "class", "children");
    const classes = () =>
        [
            "govuk-table__cell",
            props.numeric ? "govuk-table__cell--numeric" : "",
            props.stretch ? "govuk-table__cell--stretch" : "",
            props.noWrap ? "govuk-table__cell--no-wrap" : "",
            props.small ? "govuk-table__cell--small" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <td class={classes()} {...rest}>
            {props.children ?? ""}
        </td>
    );
}
