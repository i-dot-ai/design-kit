/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SideNavProps = JSX.IntrinsicElements['nav'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SideNav(props: SideNavProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["side-nav", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <nav class={classes()} {...rest}>
            {props.children ?? ""}
        </nav>
    );
}
