/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type BackLinkProps = JSX.IntrinsicElements['a'] & {
    inverse?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function BackLink(props: BackLinkProps) {
    const rest = omit(props, "inverse", "class", "children");
    const classes = () =>
        [
            "govuk-back-link",
            props.inverse ? "govuk-back-link--inverse" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <a class={classes()} {...rest}>
            {props.children ?? ""}
        </a>
    );
}
