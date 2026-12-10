/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableHeaderProps = JSX.IntrinsicElements['th'] & {
    numeric?: boolean;
    scope?: "col" | "row" | "colgroup" | "rowgroup";
    class?: string;
    children?: JSX.Element;
};

export default function TableHeader(props: TableHeaderProps) {
    const rest = omit(props, "numeric", "scope", "class", "children");
    const classes = () =>
        [
            "govuk-table__header",
            props.numeric ? "govuk-table__header--numeric" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <th class={classes()} scope={props.scope ?? "col"} {...rest}>
            {props.children ?? ""}
        </th>
    );
}
