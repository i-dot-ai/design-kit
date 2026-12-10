/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CheckboxesProps = JSX.IntrinsicElements['div'] & {
    small?: boolean;
    subtle?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Checkboxes(props: CheckboxesProps) {
    const rest = omit(props, "small", "subtle", "class", "children");
    const classes = () =>
        [
            "govuk-checkboxes",
            props.small ? "govuk-checkboxes--small" : "",
            props.subtle ? "govuk-checkboxes--subtle" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} data-module="govuk-checkboxes" {...rest}>
            {props.children ?? ""}
        </div>
    );
}
