/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CheckboxConditionalProps = JSX.IntrinsicElements['div'] & {
    hidden?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function CheckboxConditional(props: CheckboxConditionalProps) {
    const merged = { hidden: true, ...props };
    const rest = omit(merged, "hidden", "class", "children");
    const classes = () =>
        [
            "govuk-checkboxes__conditional",
            merged.hidden ? "govuk-checkboxes__conditional--hidden" : "",
            merged.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} {...rest}>
            {merged.children ?? ""}
        </div>
    );
}
