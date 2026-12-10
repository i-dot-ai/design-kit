/** @jsxImportSource @solidjs/web */

import type { JSX } from "@solidjs/web";

type RadioDividerProps = {
    class?: string;
    children?: JSX.Element;
};

export default function RadioDivider(props: RadioDividerProps) {
    const classes = () =>
        ["govuk-radios__divider", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()}>
            {props.children ?? "or"}
        </div>
    );
}
