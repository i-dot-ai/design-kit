/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TaskListLinkProps = JSX.IntrinsicElements['a'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TaskListLink(props: TaskListLinkProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-link govuk-task-list__link", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <a class={classes()} {...rest}>
            {props.children ?? ""}
        </a>
    );
}
