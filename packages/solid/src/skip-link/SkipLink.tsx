/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SkipLinkProps = JSX.IntrinsicElements['a'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SkipLink(props: SkipLinkProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-skip-link", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <a class={classes()} data-module="govuk-skip-link" {...rest}>
            {props.children ?? ""}
        </a>
    );
}
