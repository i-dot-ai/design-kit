/** @jsxImportSource @solidjs/web */

import { onSettled, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type TabsProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function Tabs(props: TabsProps) {
    let el: HTMLDivElement | undefined;
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-tabs", props.class ?? ""].filter(Boolean).join(" ");
    onSettled(() => {
        if (!el) return;
        // Dynamic import keeps govuk-frontend out of SSR.
        void import("govuk-frontend").then(({ Tabs }) => {
            if (!el) return;
            if (el.hasAttribute(`data-${Tabs.moduleName}-init`)) return;
            new Tabs(el);
        });
    });

    return (
        <div class={classes()} data-module="govuk-tabs" ref={el} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
