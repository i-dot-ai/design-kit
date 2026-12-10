/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TableProps = JSX.IntrinsicElements['table'] & {
    smallTextUntilTablet?: boolean;
    subtle?: boolean;
    summary?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Table(props: TableProps) {
    const rest = omit(props, "smallTextUntilTablet", "subtle", "summary", "class", "children");
    const classes = () =>
        [
            "govuk-table",
            props.smallTextUntilTablet ? "govuk-table--small-text-until-tablet" : "",
            props.subtle ? "govuk-table--subtle" : "",
            props.summary ? "govuk-table--summary" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <table class={classes()} {...rest}>
            {props.children ?? ""}
        </table>
    );
}
