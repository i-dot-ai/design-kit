import { describe, it, expect } from "vitest";
import { Avatar, AvatarGroup } from "@i-dot-ai-npm/component-library-svelte";
import { renderSvelte } from "../../../render/svelte";
import { expectVariantClass } from "../../../iai-variants-helpers/variants";
import { iaiAvatarVariants } from "../iai-variants";

describe("Matches i.AI variant classes - Avatar", () => {
    for (const variant of iaiAvatarVariants) {
        it(variant.name, () => {
            const html = renderSvelte(Avatar, variant.props);
            expectVariantClass(html, variant);
        });
    }

    it("whitespace-only fullName shows the fallback icon", () => {
        expect(renderSvelte(Avatar, { fullName: "  " })).toContain("<svg");
    });

    it("href renders a link, onclick renders a button", () => {
        expect(renderSvelte(Avatar, { href: "/profile" })).toContain("<a ");
        expect(renderSvelte(Avatar, { onclick: () => {} })).toContain("<button");
    });

    it("maxNumber only adds the +N avatar when names go over it", () => {
        const over = renderSvelte(AvatarGroup as never, { fullNames: ["Angela Jones", "Ravi Kapoor", "Maya Patel"], maxNumber: 2 });
        expect(over).toContain("+1");
        expect(over).toContain("and 1 more person<");
        expect(over).not.toContain("Maya Patel");
        expect(renderSvelte(AvatarGroup as never, { fullNames: ["Angela Jones", "Ravi Kapoor"], maxNumber: 2 })).not.toContain("iai-avatar--more");
    });

    it("announceFullName hides the initials and adds the full name for screen readers", () => {
        expect(renderSvelte(Avatar, { fullName: "Anthony Joshua", announceFullName: true })).toMatch(/<span [^>]*class="govuk-visually-hidden">Anthony Joshua<\/span>/);
        expect(renderSvelte(Avatar, { fullName: "Anthony Joshua" })).not.toContain("govuk-visually-hidden");
    });
});
