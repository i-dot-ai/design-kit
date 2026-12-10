/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CardProps = JSX.IntrinsicElements['div'] & {
    secondary?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Card(props: CardProps) {
    const rest = omit(props, "secondary", "class", "children");
    const classes = () =>
        [
            "iai-card",
            props.secondary ? "iai-card--secondary" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
