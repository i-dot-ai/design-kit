/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CharacterCountProps = JSX.IntrinsicElements['textarea'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CharacterCount(props: CharacterCountProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-textarea govuk-js-character-count", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <textarea class={classes()} {...rest}>{props.children ?? ""}</textarea>
    );
}
