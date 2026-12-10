/** @jsxImportSource @solidjs/web */

import { createEffect, onCleanup, omit } from "solid-js";
import type { JSX } from "@solidjs/web";
import { initModal, openModal, closeModal } from "@i-dot-ai-npm/component-library-frontend";

type ModalProps = Omit<JSX.IntrinsicElements["dialog"], "onClose"> & {
    class?: string;
    /** Controls whether the modal is open. */
    open?: boolean;
    /**
     * Called when the modal requests to close (Esc, backdrop click, or a
     * `[data-iai-modal-close]` button). Update your `open` state here.
     */
    onClose?: () => void;
    children?: JSX.Element;
};

export default function Modal(props: ModalProps) {
    const rest = omit(props, "class", "open", "onClose", "children");

    let dialog: HTMLDialogElement | undefined;

    const classes = () => ["iai-modal", props.class ?? ""].filter(Boolean).join(" ");

    createEffect(
        () => props.open,
        (open) => {
            const el = dialog;
            if (!el) return;
            initModal(el);
            if (open) openModal(el);
            else closeModal(el);
        },
    );

    const bind = (el: HTMLDialogElement) => {
        dialog = el;
        const handler = () => props.onClose?.();
        el.addEventListener("close", handler);
        onCleanup(() => el.removeEventListener("close", handler));
    };

    return (
        <dialog
            ref={bind}
            class={classes()}
            // @ts-expect-error: Solid 2 types forbid tabindex on dialog, but the modal needs it to take focus
            tabindex="-1"
            data-module="iai-modal"
            {...rest}
        >
            <div class="iai-modal__container">{props.children}</div>
        </dialog>
    );
}
