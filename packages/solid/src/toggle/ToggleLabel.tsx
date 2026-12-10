/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ToggleLabelProps = JSX.IntrinsicElements['label'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ToggleLabel(props: ToggleLabelProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-label iai-toggle__label", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <label class={classes()} {...rest}>
            {props.children ?? ""}
        </label>
    );
}
