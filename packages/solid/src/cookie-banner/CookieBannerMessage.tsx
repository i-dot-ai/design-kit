/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CookieBannerMessageProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CookieBannerMessage(props: CookieBannerMessageProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-cookie-banner__message govuk-width-container", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
