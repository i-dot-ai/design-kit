/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type NotificationBannerHeadingProps = JSX.IntrinsicElements['p'] & {
    class?: string;
    children?: JSX.Element;
};

export default function NotificationBannerHeading(props: NotificationBannerHeadingProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-notification-banner__heading", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <p class={classes()} {...rest}>
            {props.children ?? ""}
        </p>
    );
}
