<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";
    import Avatar from "../avatar/Avatar.svelte";

    type Props = HTMLAttributes<HTMLDivElement> & {
        class?: string;
        maxNumber?: number;
        fullNames?: string[];
        children?: Snippet;
    };

    let { class: className = "", maxNumber, fullNames, children, ...rest }: Props = $props();

    let classes = $derived(["iai-avatar-group", className].filter(Boolean).join(" "));
    let hidden = $derived(fullNames && maxNumber !== undefined ? fullNames.length - maxNumber : 0);
    let shown = $derived(hidden > 0 ? fullNames?.slice(0, maxNumber) : fullNames);
</script>

<div class={classes} {...rest}>
    {#if shown}
        {#each shown as fullName}
            <Avatar {fullName} announceFullName />
        {/each}
    {:else}
        {@render children?.()}
    {/if}
    {#if hidden > 0}
        <span class="iai-avatar iai-avatar--more">
            <span aria-hidden="true">+{hidden}</span>
            <span class="govuk-visually-hidden">and {hidden} more {hidden === 1 ? "person" : "people"}</span>
        </span>
    {/if}
</div>
