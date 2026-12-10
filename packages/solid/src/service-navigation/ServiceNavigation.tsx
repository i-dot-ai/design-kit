/** @jsxImportSource @solidjs/web */

import { Show, merge, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ServiceNavigationProps = JSX.IntrinsicElements['section'] & JSX.IntrinsicElements['div'] & {
    sideNav?: boolean;
    inverse?: boolean;
    serviceName?: string;
    serviceUrl?: string;
    navigationId?: string;
    menuButtonText?: string;
    ariaLabel?: string;
    hasNavigation?: boolean;
    /** Show the mobile menu toggle. Defaults to true when there is a nav list (govuk defaults to >1 item). Set false to always show the full list. */
    collapseNavigationOnMobile?: boolean;
    endSlot?: JSX.Element;
    endSlotInline?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function ServiceNavigation(rawProps: ServiceNavigationProps) {
    const props = merge(
        { navigationId: "navigation", menuButtonText: "Menu", hasNavigation: true },
        rawProps,
    );
    const rest = omit(props,
        "sideNav",
        "inverse",
        "serviceName",
        "serviceUrl",
        "navigationId",
        "menuButtonText",
        "ariaLabel",
        "hasNavigation",
        "collapseNavigationOnMobile",
        "endSlot",
        "endSlotInline",
        "class",
        "children",
    );

    const classes = () =>
        [
            "govuk-service-navigation",
            props.sideNav ? "govuk-service-navigation--side-nav" : "",
            props.inverse ? "govuk-service-navigation--inverse" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    const navLabel = () => props.ariaLabel ?? props.menuButtonText;
    const containerClasses = () =>
        [
            "govuk-width-container",
            props.endSlotInline ? "govuk-service-navigation__inlining-container" : "",
        ]
            .filter(Boolean)
            .join(" ");
    const useSection = () => props.serviceName !== undefined || props.endSlot !== undefined;

    const inner = () => (
        <div class={containerClasses()}>
            <div class="govuk-service-navigation__container">
                <Show when={props.serviceName !== undefined}>
                    <span class="govuk-service-navigation__service-name">
                        <Show
                            when={props.serviceUrl !== undefined}
                            fallback={<span class="govuk-service-navigation__text">{props.serviceName}</span>}
                        >
                            <a href={props.serviceUrl} class="govuk-service-navigation__link">
                                {props.serviceName}
                            </a>
                        </Show>
                    </span>
                </Show>
                <Show when={props.hasNavigation}>
                    <nav aria-label={navLabel()} class="govuk-service-navigation__wrapper">
                        <Show when={props.collapseNavigationOnMobile ?? props.hasNavigation}>
                            <button
                                type="button"
                                class="govuk-service-navigation__toggle govuk-js-service-navigation-toggle"
                                aria-controls={props.navigationId}
                                hidden
                                aria-hidden="true"
                            >
                                {props.menuButtonText}
                            </button>
                        </Show>
                        <ul class="govuk-service-navigation__list" id={props.navigationId}>
                            {props.children ?? ""}
                        </ul>
                    </nav>
                </Show>
            </div>
            {props.endSlot}
        </div>
    );

    return (
        <Show
            when={useSection()}
            fallback={
                <div class={classes()} data-module="govuk-service-navigation" {...rest}>
                    {inner()}
                </div>
            }
        >
            <section
                aria-label={props.ariaLabel ?? "Service information"}
                class={classes()}
                data-module="govuk-service-navigation"
                {...rest}
            >
                {inner()}
            </section>
        </Show>
    );
}
