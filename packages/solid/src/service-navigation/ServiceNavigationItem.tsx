/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ServiceNavigationItemProps = JSX.IntrinsicElements['a'] & JSX.IntrinsicElements['span'] & {
    href?: string;
    current?: boolean;
    active?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function ServiceNavigationItem(props: ServiceNavigationItemProps) {
    const rest = omit(props, "href", "current", "active", "class", "children");
    const isActive = () => props.current || props.active;
    const classes = () =>
        [
            "govuk-service-navigation__item",
            isActive() ? "govuk-service-navigation__item--active" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");
    const ariaCurrent = () => (props.current ? "page" : props.active ? "true" : undefined);
    const inner = () => (
        <Show when={isActive()} fallback={props.children ?? ""}>
            <strong class="govuk-service-navigation__active-fallback">{props.children ?? ""}</strong>
        </Show>
    );

    return (
        <li class={classes()}>
            <Show
                when={props.href !== undefined}
                fallback={
                    <span class="govuk-service-navigation__text" aria-current={ariaCurrent()} {...rest}>
                        {inner()}
                    </span>
                }
            >
                <a class="govuk-service-navigation__link" href={props.href} aria-current={ariaCurrent()} {...rest}>
                    {inner()}
                </a>
            </Show>
        </li>
    );
}
