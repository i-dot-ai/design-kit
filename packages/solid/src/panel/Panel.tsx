/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PanelProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function Panel(props: PanelProps) {
    const rest = omit(props, "class", "children");
    const classes = () => {
        const isInterruption = (props.class ?? "").includes("govuk-panel--interruption");
        return [
            "govuk-panel",
            isInterruption ? "" : "govuk-panel--confirmation",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");
    };

    return (
        <div class={classes()} {...rest}>
            {props.children}
        </div>
    );
}
