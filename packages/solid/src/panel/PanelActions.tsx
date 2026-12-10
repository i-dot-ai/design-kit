/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PanelActionsProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function PanelActions(props: PanelActionsProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-panel__actions", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children}
        </div>
    );
}
