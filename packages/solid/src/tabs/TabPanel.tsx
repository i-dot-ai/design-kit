/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TabPanelProps = JSX.IntrinsicElements['div'] & {
    hidden?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function TabPanel(props: TabPanelProps) {
    const rest = omit(props, "hidden", "class", "children");
    const classes = () =>
        [
            "govuk-tabs__panel",
            props.hidden ? "govuk-tabs__panel--hidden" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
