/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableSearchAndFilterProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TableSearchAndFilter(props: TableSearchAndFilterProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-table__search-and-filter-wrapper", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
