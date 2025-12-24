import {setNumber} from "./utils/setNumber";
import {it, describe, expect} from "vitest";

describe("setNumber test", () => {
    it("Convierte '03' a '3'", () => {
        expect(setNumber("03")).toBe("3");
    });

    it("Convierte '4' a '4", () => {
        expect(setNumber("4")).toBe("4");
    });
});