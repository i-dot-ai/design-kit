/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ListProps = JSX.IntrinsicElements['ol'] & JSX.IntrinsicElements['ul'] & {
    spaced?: boolean;
    numbered?: string;
    class?: string;
    children?: JSX.Element;
};

export default function List(props: ListProps) {
    const rest = omit(props, "spaced", "numbered", "class", "children");

    return (
        props.numbered ? (
            <ol class={["govuk-list govuk-list--number", props.spaced ? "govuk-list--spaced" : "", props.class ?? ""].filter(Boolean).join(" ")} {...rest}>
                {props.children ?? ""}
            </ol>
        ) : (
            <ul class={["govuk-list", props.spaced ? "govuk-list--spaced" : "", props.class ?? ""].filter(Boolean).join(" ")} {...rest}>
                {props.children ?? ""}
            </ul>
        )
    );
}
