/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CardIconProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CardIcon(props: CardIconProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["iai-card__icon", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} aria-hidden="true" {...rest}>
            {props.children ?? ""}
        </div>
    );
}
