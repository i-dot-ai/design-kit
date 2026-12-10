/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ContentsPanelListHeadingProps = JSX.IntrinsicElements['h3'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ContentsPanelListHeading(props: ContentsPanelListHeadingProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["contents-panel__list-heading", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h3 class={classes()} {...rest}>
            {props.children}
        </h3>
    );
}
