/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ContentsPanelListProps = JSX.IntrinsicElements['ul'] & {
    class?: string;
    children?: JSX.Element;
};

export default function ContentsPanelList(props: ContentsPanelListProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["contents-panel__list", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <ul class={classes()} {...rest}>
            {props.children}
        </ul>
    );
}
