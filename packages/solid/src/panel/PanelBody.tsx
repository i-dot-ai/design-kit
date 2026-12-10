/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PanelBodyProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function PanelBody(props: PanelBodyProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-panel__body", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children}
        </div>
    );
}
