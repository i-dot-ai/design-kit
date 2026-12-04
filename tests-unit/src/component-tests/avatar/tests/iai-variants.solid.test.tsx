import { describe, it, expect } from "vitest";
import { Avatar, AvatarGroup } from "@i-dot-ai-npm/component-library-solid";
import { renderSolid } from "../../../render/solid";
import { expectVariantClass } from "../../../iai-variants-helpers/variants";
import { iaiAvatarVariants } from "../iai-variants";

describe("Matches i.AI variant classes - Avatar", () => {
    for (const variant of iaiAvatarVariants) {
        it(variant.name, () => {
            const html = renderSolid(Avatar, variant.props);
            expectVariantClass(html, variant);
        });
    }

    it("whitespace-only fullName shows the fallback icon", () => {
        expect(renderSolid(Avatar, { fullName: "  " })).toContain("<svg");
    });

    it("href renders a link, onClick renders a button", () => {
        expect(renderSolid(Avatar, { href: "/profile" })).toContain("<a ");
        expect(renderSolid(Avatar, { onClick: () => {} })).toContain("<button");
    });

    it("maxNumber only adds the +N avatar when names go over it", () => {
        const over = renderSolid(AvatarGroup as never, { fullNames: ["Angela Jones", "Ravi Kapoor", "Maya Patel"], maxNumber: 2 });
        expect(over).toContain("+1");
        expect(over).toContain("and 1 more person<");
        expect(over).not.toContain("Maya Patel");
        expect(renderSolid(AvatarGroup as never, { fullNames: ["Angela Jones", "Ravi Kapoor"], maxNumber: 2 })).not.toContain("iai-avatar--more");
    });

    it("announceFullName hides the initials and adds the full name for screen readers", () => {
        expect(renderSolid(Avatar, { fullName: "Anthony Joshua", announceFullName: true })).toMatch(/<span [^>]*class="govuk-visually-hidden">Anthony Joshua<\/span>/);
        expect(renderSolid(Avatar, { fullName: "Anthony Joshua" })).not.toContain("govuk-visually-hidden");
    });
});
