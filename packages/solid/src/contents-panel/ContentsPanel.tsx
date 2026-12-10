/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ContentsPanelProps = JSX.IntrinsicElements['nav'] & {
    heading?: string;
    headingId?: string;
    class?: string;
    children?: JSX.Element;
};

export default function ContentsPanel(props: ContentsPanelProps) {
    const rest = omit(props, "heading", "headingId", "class", "children");
    const headingId = () => props.headingId ?? "contents-panel-heading";
    const classes = () =>
        ["contents-panel", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <nav class={classes()} aria-labelledby={headingId()} {...rest}>
            <h2 class="govuk-visually-hidden" id={headingId()}>
                {props.heading ?? "Pages in this section"}
            </h2>
            {props.children}
        </nav>
    );
}
