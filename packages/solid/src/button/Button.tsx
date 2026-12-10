/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type ButtonProps = Omit<JSX.IntrinsicElements['a'] & JSX.IntrinsicElements['button'], 'type' | 'href'> & {
    secondary?: boolean;
    tertiary?: boolean;
    warning?: boolean;
    inverse?: boolean;
    small?: boolean;
    startButton?: boolean;
    href?: string;
    type?: "button" | "menu" | "submit" | "reset";
    class?: string;
    children?: JSX.Element;
};

const StartIcon = () => (
    <svg
        class="govuk-button__start-icon"
        xmlns="http://www.w3.org/2000/svg"
        width="17.5"
        height="19"
        viewBox="0 0 33 40"
        aria-hidden="true"
        // @ts-ignore-next-line: needed to match govuk html exactly
        focusable="false"
    >
        <path fill="currentColor" d="M0 0h13l20 20-20 20H0l20-20z" />
    </svg>
);

export default function Button(props: ButtonProps) {
    const rest = omit(props, "secondary", "tertiary", "warning", "inverse", "small", "startButton", "href", "type", "class", "children");

    const classes = () => ["govuk-button", props.secondary ? "govuk-button--secondary" : "", props.warning ? "govuk-button--warning" : "", props.inverse ? "govuk-button--inverse" : "", props.tertiary ? "govuk-button--tertiary" : "", props.small ? "govuk-button--small" : "", props.startButton ? "govuk-button--start" : "", props.class ?? ""].filter(Boolean).join(" ");

    return (
        props.href ? (
            <a href={props.href} role="button" draggable="false" class={classes()} data-module="govuk-button" {...rest}>
                {props.children ?? ""}
                {props.startButton ? <StartIcon /> : null}
            </a>
        ) : (
            <button type={props.type ?? "submit"} class={classes()} data-module="govuk-button" {...rest}>
                {props.children ?? ""}
                {props.startButton ? <StartIcon /> : null}
            </button>
        )
    );
}
