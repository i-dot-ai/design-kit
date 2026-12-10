/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TaskListProps = JSX.IntrinsicElements['ul'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TaskList(props: TaskListProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-task-list", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <ul class={classes()} {...rest}>
            {props.children ?? ""}
        </ul>
    );
}
