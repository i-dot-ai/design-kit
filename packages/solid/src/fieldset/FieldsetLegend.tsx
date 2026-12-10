/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type FieldsetLegendProps = JSX.IntrinsicElements['legend'] & {
    size?: "small" | "medium" | "large" | "xl";
    isPageHeading?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function FieldsetLegend(props: FieldsetLegendProps) {
    const rest = omit(props, "size", "isPageHeading", "class", "children");
    const classes = () =>
        [
            "govuk-fieldset__legend",
            (props.size ? { "small": "govuk-fieldset__legend--s", "medium": "govuk-fieldset__legend--m", "large": "govuk-fieldset__legend--l", "xl": "govuk-fieldset__legend--xl" }[props.size] : ""),
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <legend class={classes()} {...rest}>
            <Show when={props.isPageHeading} fallback={props.children ?? ""}>
                <h1 class="govuk-fieldset__heading">{props.children ?? ""}</h1>
            </Show>
        </legend>
    );
}
