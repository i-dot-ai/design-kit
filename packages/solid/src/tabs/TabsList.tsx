/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TabsListProps = JSX.IntrinsicElements['ul'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TabsList(props: TabsListProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-tabs__list", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <ul class={classes()} {...rest}>
            {props.children ?? ""}
        </ul>
    );
}
