/** @jsxImportSource @solidjs/web */

import { onSettled, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type AccordionProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function Accordion(props: AccordionProps) {
    let el: HTMLDivElement | undefined;
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-accordion", props.class ?? ""].filter(Boolean).join(" ");
    onSettled(() => {
        if (!el) return;
        // Dynamic import keeps govuk-frontend out of SSR.
        void import("govuk-frontend").then(({ Accordion }) => {
            if (!el) return;
            if (el.hasAttribute(`data-${Accordion.moduleName}-init`)) return;
            new Accordion(el);
        });
    });

    return (
        <div class={classes()} data-module="govuk-accordion" ref={el} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
