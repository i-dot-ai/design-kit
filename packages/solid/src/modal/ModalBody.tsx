/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ModalBodyProps = JSX.IntrinsicElements["div"] & {
    class?: string;
    children?: JSX.Element;
};

export default function ModalBody(props: ModalBodyProps) {
    const rest = omit(props, "class", "children");
    const classes = () => ["iai-modal__body", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children}
        </div>
    );
}
