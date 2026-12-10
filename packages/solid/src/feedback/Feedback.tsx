/** @jsxImportSource @solidjs/web */

import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type FeedbackProps = JSX.IntrinsicElements['div'] & {
    title?: string;
    class?: string;
    children?: JSX.Element;
};

export default function Feedback(props: FeedbackProps) {
    const rest = omit(props, "title", "class", "children");
    const classes = () =>
        ["govuk-feedback govuk-width-container", props.class ?? ""]
            .filter(Boolean)
            .join(" ");

    return (
        <div class={classes()} {...rest}>
            <div class="govuk-grid-row">
                <div class="govuk-grid-column-two-thirds">
                    <h2 class="govuk-feedback__title">{props.title}</h2>
                    <Show when={props.children}>
                        <div class="govuk-feedback__body">{props.children}</div>
                    </Show>
                </div>
            </div>
        </div>
    );
}
