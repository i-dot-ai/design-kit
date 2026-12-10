/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ModalTitleProps = JSX.IntrinsicElements["h2"] & {
    class?: string;
    children?: JSX.Element;
};

export default function ModalTitle(props: ModalTitleProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-heading-m", "iai-modal__title", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h2 class={classes()} {...rest}>
            {props.children}
        </h2>
    );
}
