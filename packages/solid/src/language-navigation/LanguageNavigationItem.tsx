/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type LanguageNavigationItemProps = JSX.IntrinsicElements['span'] & JSX.IntrinsicElements['a'] & {
    href?: string;
    current?: boolean;
    lang?: string;
    dir?: "ltr" | "rtl" | "auto";
    hreflang?: string;
    languageDescriptionText?: string;
    children?: JSX.Element;
};

export default function LanguageNavigationItem(props: LanguageNavigationItemProps) {
    const rest = omit(props,
        "href",
        "current",
        "lang",
        "dir",
        "hreflang",
        "languageDescriptionText",
        "children",
    );

    return (
        <li class="govuk-language-navigation__list-item">
            <Show
                when={props.current}
                fallback={
                    <a
                        class="govuk-language-navigation__link"
                        href={props.href}
                        rel="alternate"
                        lang={props.lang}
                        hreflang={props.hreflang ?? props.lang}
                        dir={props.dir}
                        {...rest}
                    >
                        {props.children}
                        <Show when={props.languageDescriptionText}>
                            <span class="govuk-visually-hidden"> {props.languageDescriptionText}</span>
                        </Show>
                    </a>
                }
            >
                <span
                    class="govuk-language-navigation__text"
                    aria-current="true"
                    lang={props.lang}
                    dir={props.dir}
                    {...rest}
                >
                    {props.children}
                </span>
            </Show>
        </li>
    );
}
