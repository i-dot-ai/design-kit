/** @jsxImportSource @solidjs/web */

import type { JSX } from "@solidjs/web";

type CheckboxDividerProps = {
    class?: string;
    children?: JSX.Element;
};

export default function CheckboxDivider(props: CheckboxDividerProps) {
    const classes = () =>
        ["govuk-checkboxes__divider", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()}>
            {props.children ?? "or"}
        </div>
    );
}
