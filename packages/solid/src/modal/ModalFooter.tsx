/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ModalFooterProps = JSX.IntrinsicElements["div"] & {
    class?: string;
    children?: JSX.Element;
};

export default function ModalFooter(props: ModalFooterProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["iai-modal__footer", "govuk-button-group", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children}
        </div>
    );
}
