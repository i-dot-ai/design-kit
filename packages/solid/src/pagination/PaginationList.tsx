/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PaginationListProps = JSX.IntrinsicElements['ul'] & {
    class?: string;
    children?: JSX.Element;
};

export default function PaginationList(props: PaginationListProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-pagination__list", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <ul class={classes()} {...rest}>
            {props.children ?? ""}
        </ul>
    );
}
