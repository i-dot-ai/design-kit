/** @jsxImportSource solid-js */

import { For, Show, splitProps } from "solid-js";
import type { JSX } from "solid-js";
import Avatar from "../avatar/Avatar";

type AvatarGroupProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    maxNumber?: number;
    fullNames?: string[];
    children?: JSX.Element;
};

export default function AvatarGroup(props: AvatarGroupProps) {
    const [local, rest] = splitProps(props, ["class", "maxNumber", "fullNames", "children"]);
    const classes = () =>
        ["iai-avatar-group", local.class ?? ""].filter(Boolean).join(" ");
    const hidden = () => (local.fullNames && local.maxNumber !== undefined ? local.fullNames.length - local.maxNumber : 0);
    const shown = () => (hidden() > 0 ? local.fullNames?.slice(0, local.maxNumber) : local.fullNames);

    return (
        <div class={classes()} {...rest}>
            <Show when={shown()} fallback={local.children ?? ""}>
                {(names) => (
                    <For each={names()}>{(fullName) => <Avatar fullName={fullName} announceFullName />}</For>
                )}
            </Show>
            <Show when={hidden() > 0}>
                <span class="iai-avatar iai-avatar--more">
                    <span aria-hidden="true">{`+${hidden()}`}</span>
                    <span class="govuk-visually-hidden">{`and ${hidden()} more ${hidden() === 1 ? "person" : "people"}`}</span>
                </span>
            </Show>
        </div>
    );
}
