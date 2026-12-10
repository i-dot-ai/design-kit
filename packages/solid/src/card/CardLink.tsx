/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CardLinkProps = JSX.IntrinsicElements['a'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CardLink(props: CardLinkProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["iai-card__link", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <a class={classes()} {...rest}>
            {props.children ?? ""}
        </a>
    );
}
