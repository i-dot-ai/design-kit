/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PaginationProps = JSX.IntrinsicElements['nav'] & {
    block?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Pagination(props: PaginationProps) {
    const rest = omit(props, "block", "class", "children");
    const classes = () =>
        [
            "govuk-pagination",
            props.block ? "govuk-pagination--block" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <nav class={classes()} aria-label="Pagination" {...rest}>
            {props.children ?? ""}
        </nav>
    );
}
