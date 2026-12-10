/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TabProps = JSX.IntrinsicElements['a'] & {
    selected?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Tab(props: TabProps) {
    const rest = omit(props, "selected", "class", "children");
    const classes = () =>
        ["govuk-tabs__tab", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <li class={["govuk-tabs__list-item", props.selected ? "govuk-tabs__list-item--selected" : ""].filter(Boolean).join(" ")}>
            <a class={classes()} {...rest}>
                {props.children ?? ""}
            </a>
        </li>
    );
}
