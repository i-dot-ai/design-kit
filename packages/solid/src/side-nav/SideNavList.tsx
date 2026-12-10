/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type SideNavListProps = JSX.IntrinsicElements['ul'] & {
    class?: string;
    children?: JSX.Element;
};

export default function SideNavList(props: SideNavListProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-list govuk-list--spaced", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <ul class={classes()} {...rest}>
            {props.children ?? ""}
        </ul>
    );
}
