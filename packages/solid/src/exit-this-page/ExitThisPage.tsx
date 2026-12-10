/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ExitThisPageProps = JSX.IntrinsicElements['div'] & {
    redirectUrl?: string;
    id?: string;
    class?: string;
    children?: JSX.Element;
};

export default function ExitThisPage(props: ExitThisPageProps) {
    const rest = omit(props, "redirectUrl", "id", "class", "children");
    const classes = () =>
        ["govuk-exit-this-page", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div
            id={props.id}
            class={classes()}
            data-module="govuk-exit-this-page"
            {...rest}
        >
            <a
                href={props.redirectUrl ?? "https://www.bbc.co.uk/weather"}
                role="button"
                draggable="false"
                class="govuk-button govuk-button--warning govuk-exit-this-page__button govuk-js-exit-this-page-button"
                data-module="govuk-button"
                rel="nofollow noreferrer"
            >
                <Show
                    when={props.children}
                    fallback={
                        <>
                            <span class="govuk-visually-hidden">Emergency</span> Exit this page
                        </>
                    }
                >
                    {props.children}
                </Show>
            </a>
        </div>
    );
}
