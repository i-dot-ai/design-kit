/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableCaptionProps = JSX.IntrinsicElements['caption'] & {
    size?: "small" | "medium" | "large" | "xl";
    class?: string;
    children?: JSX.Element;
};

export default function TableCaption(props: TableCaptionProps) {
    const rest = omit(props, "size", "class", "children");
    const classes = () =>
        [
            "govuk-table__caption",
            (props.size ? { "small": "govuk-table__caption--s", "medium": "govuk-table__caption--m", "large": "govuk-table__caption--l", "xl": "govuk-table__caption--xl" }[props.size] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <caption class={classes()} {...rest}>
            {props.children ?? ""}
        </caption>
    );
}
