/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type RadioConditionalProps = JSX.IntrinsicElements['div'] & {
    hidden?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function RadioConditional(props: RadioConditionalProps) {
    const merged = { hidden: true, ...props };
    const rest = omit(merged, "hidden", "class", "children");
    const classes = () =>
        [
            "govuk-radios__conditional",
            merged.hidden ? "govuk-radios__conditional--hidden" : "",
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
