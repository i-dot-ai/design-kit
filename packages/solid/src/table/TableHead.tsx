/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableHeadProps = JSX.IntrinsicElements['thead'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TableHead(props: TableHeadProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-table__head", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <thead class={classes()} {...rest}>
            {props.children ?? ""}
        </thead>
    );
}
