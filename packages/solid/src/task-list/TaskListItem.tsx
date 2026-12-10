/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TaskListItemProps = JSX.IntrinsicElements['li'] & {
    withLink?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function TaskListItem(props: TaskListItemProps) {
    const rest = omit(props, "withLink", "class", "children");
    const classes = () =>
        [
            "govuk-task-list__item",
            props.withLink ? "govuk-task-list__item--with-link" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <li class={classes()} {...rest}>
            {props.children ?? ""}
        </li>
    );
}
