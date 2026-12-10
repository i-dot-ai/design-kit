/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CharacterCountMessageProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CharacterCountMessage(props: CharacterCountMessageProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-hint govuk-character-count__message", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
