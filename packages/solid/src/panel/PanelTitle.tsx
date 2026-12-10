/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PanelTitleProps = JSX.IntrinsicElements['h1'] & {
    class?: string;
    children?: JSX.Element;
};

export default function PanelTitle(props: PanelTitleProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-panel__title", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h1 class={classes()} {...rest}>
            {props.children}
        </h1>
    );
}
