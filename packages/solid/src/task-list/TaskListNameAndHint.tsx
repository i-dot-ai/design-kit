/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TaskListNameAndHintProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function TaskListNameAndHint(props: TaskListNameAndHintProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-task-list__name-and-hint", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
