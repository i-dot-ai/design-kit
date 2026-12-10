/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SideNavSubnavHeadingProps = JSX.IntrinsicElements['h3'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SideNavSubnavHeading(props: SideNavSubnavHeadingProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["side-nav__section-heading", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h3 class={classes()} {...rest}>
            {props.children ?? ""}
        </h3>
    );
}
