/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ToggleProps = JSX.IntrinsicElements['input'] & {
    class?: string;
};

export default function Toggle(props: ToggleProps) {
    const rest = omit(props, "class");
    const classes = () =>
        ["iai-toggle__input", props.class ?? ""].filter(Boolean).join(" ");

    return <input class={classes()} type="checkbox" role="switch" {...rest} />;
}
