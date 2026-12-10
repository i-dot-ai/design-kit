/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type LinkProps = JSX.IntrinsicElements['a'] & {
    noUnderline?: boolean;
    noVisitedState?: boolean;
    variant?: "warning" | "inverse";
    class?: string;
    children?: JSX.Element;
};

export default function Link(props: LinkProps) {
    const rest = omit(props, "noUnderline", "noVisitedState", "variant", "class", "children");
    const classes = () =>
        [
            "govuk-link",
            props.noUnderline ? "govuk-link--no-underline" : "",
            props.noVisitedState ? "govuk-link--no-visited-state" : "",
            (props.variant ? { "warning": "govuk-link--warning", "inverse": "govuk-link--inverse" }[props.variant] : ""),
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
