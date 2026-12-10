/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type DetailsProps = JSX.IntrinsicElements['details'] & {
    class?: string;
    children?: JSX.Element;
};

export default function Details(props: DetailsProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-details", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <details class={classes()} {...rest}>
            {props.children ?? ""}
        </details>
    );
}
