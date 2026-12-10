/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type NotificationBannerTitleProps = JSX.IntrinsicElements['h2'] & {
    class?: string;
    children?: JSX.Element;
};

export default function NotificationBannerTitle(props: NotificationBannerTitleProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-notification-banner__title", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h2 class={classes()} id="govuk-notification-banner-title" {...rest}>
            {props.children ?? ""}
        </h2>
    );
}
