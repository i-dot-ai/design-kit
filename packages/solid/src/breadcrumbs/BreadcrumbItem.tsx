/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type BreadcrumbItemProps = JSX.IntrinsicElements['li'] & {
    href?: string;
    class?: string;
    children?: JSX.Element;
};

export default function BreadcrumbItem(props: BreadcrumbItemProps) {
    const rest = omit(props, "href", "class", "children");
    const classes = () =>
        ["govuk-breadcrumbs__list-item", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <Show
            when={props.href !== undefined}
            fallback={
                <li class={classes()} aria-current="page" {...rest}>
                    {props.children ?? ""}
                </li>
            }
        >
            <li class={classes()} {...rest}>
                <a class="govuk-breadcrumbs__link" href={props.href}>
                    {props.children ?? ""}
                </a>
            </li>
        </Show>
    );
}
