/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type WarningTextProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function WarningText(props: WarningTextProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-warning-text", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            <span class="govuk-warning-text__icon" aria-hidden="true">
                !
            </span>
            <strong class="govuk-warning-text__text">
                <span class="govuk-visually-hidden">
                    Warning
                </span>
                {props.children ?? ""}
            </strong>
        </div>
    );
}
