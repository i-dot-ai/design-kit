/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type LabelProps = JSX.IntrinsicElements['label'] & {
    size?: "small" | "medium" | "large" | "xl";
    isPageHeading?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Label(props: LabelProps) {
    const rest = omit(props, "size", "isPageHeading", "class", "children");
    const classes = () =>
        [
            "govuk-label",
            (props.size ? { "small": "govuk-label--s", "medium": "govuk-label--m", "large": "govuk-label--l", "xl": "govuk-label--xl" }[props.size] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    const label = (
        <label class={classes()} {...rest}>
            {props.children ?? ""}
        </label>
    );

    return props.isPageHeading ? (
        <h1 class="govuk-label-wrapper">{label}</h1>
    ) : (
        label
    );
}
