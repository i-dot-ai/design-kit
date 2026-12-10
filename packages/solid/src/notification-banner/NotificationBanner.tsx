/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type NotificationBannerProps = JSX.IntrinsicElements['div'] & {
    success?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function NotificationBanner(props: NotificationBannerProps) {
    const rest = omit(props, "success", "class", "children");

    return (
        props.success ? (
            <div class={["govuk-notification-banner govuk-notification-banner--success", props.class ?? ""].filter(Boolean).join(" ")} role="alert" aria-labelledby="govuk-notification-banner-title" data-module="govuk-notification-banner" {...rest}>
                {props.children ?? ""}
            </div>
        ) : (
            <div class={["govuk-notification-banner", props.class ?? ""].filter(Boolean).join(" ")} role="region" aria-labelledby="govuk-notification-banner-title" data-module="govuk-notification-banner" {...rest}>
                {props.children ?? ""}
            </div>
        )
    );
}
