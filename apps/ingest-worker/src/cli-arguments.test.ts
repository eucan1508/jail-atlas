import { describe, expect, it } from "vitest";

import { CliArgumentError, parseCliArguments, parseLiveCliArguments } from "./cli-arguments.ts";
import { SYNTHETIC_SCOTT_ADAPTER_ID, SYNTHETIC_SCOTT_SOURCE_ID } from "./execution-guard.ts";

describe("parseCliArguments", () => {
  it("creates a closed synthetic execution request", () => {
    expect(parseCliArguments(["run", "--scenario=valid-empty", "--dry-run"])).toEqual({
      adapterId: SYNTHETIC_SCOTT_ADAPTER_ID,
      sourceId: SYNTHETIC_SCOTT_SOURCE_ID,
      scenario: "valid-empty",
      dryRun: true
    });
  });

  it.each([
    ["missing dry-run", ["run", "--scenario=current-custody"]],
    ["unknown command", ["live", "--scenario=current-custody", "--dry-run"]],
    ["unknown scenario", ["run", "--scenario=live", "--dry-run"]],
    ["unknown argument", ["run", "--scenario=current-custody", "--dry-run", "--write"]]
  ])("rejects %s", (_name, arguments_) => {
    expect(() => parseCliArguments(arguments_)).toThrow(CliArgumentError);
  });
});

describe("parseLiveCliArguments", () => {
  it("accepts an explicit live dry-run", () => {
    expect(parseLiveCliArguments(["run", "--dry-run"])).toEqual({ dryRun: true });
  });

  it("defaults live execution to a write-capable run", () => {
    expect(parseLiveCliArguments(["run"])).toEqual({ dryRun: false });
  });

  it("accepts a state batch request", () => {
    expect(parseLiveCliArguments(["run", "--state=ia", "--dry-run"])).toEqual({
      dryRun: true,
      state: "IA"
    });
  });

  it("accepts the separator pnpm passes to a package script", () => {
    expect(parseLiveCliArguments(["--", "run", "--state=IA", "--dry-run"])).toEqual({
      dryRun: true,
      state: "IA"
    });
  });

  it("accepts the Texas state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=tx", "--dry-run"])).toEqual({
      dryRun: true,
      state: "TX"
    });
  });

  it("accepts the Arkansas state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=ar", "--dry-run"])).toEqual({
      dryRun: true,
      state: "AR"
    });
  });

  it("accepts the Kansas state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=ks", "--dry-run"])).toEqual({
      dryRun: true,
      state: "KS"
    });
  });

  it("accepts the Wisconsin state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=wi", "--dry-run"])).toEqual({
      dryRun: true,
      state: "WI"
    });
  });

  it("accepts the Louisiana state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=la", "--dry-run"])).toEqual({
      dryRun: true,
      state: "LA"
    });
  });

  it("accepts the Indiana state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=in", "--dry-run"])).toEqual({
      dryRun: true,
      state: "IN"
    });
  });

  it("accepts the Kentucky state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=ky", "--dry-run"])).toEqual({
      dryRun: true,
      state: "KY"
    });
  });

  it("accepts the Tennessee state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=tn", "--dry-run"])).toEqual({
      dryRun: true,
      state: "TN"
    });
  });

  it("accepts the North Carolina state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=nc", "--dry-run"])).toEqual({
      dryRun: true,
      state: "NC"
    });
  });

  it("accepts the Illinois state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=il", "--dry-run"])).toEqual({
      dryRun: true,
      state: "IL"
    });
  });

  it("accepts the Ohio state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=oh", "--dry-run"])).toEqual({
      dryRun: true,
      state: "OH"
    });
  });

  it("accepts the South Carolina state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=sc", "--dry-run"])).toEqual({
      dryRun: true,
      state: "SC"
    });
  });

  it("accepts the Georgia state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=ga", "--dry-run"])).toEqual({
      dryRun: true,
      state: "GA"
    });
  });

  it("accepts the Florida state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=fl", "--dry-run"])).toEqual({
      dryRun: true,
      state: "FL"
    });
  });

  it("accepts the Alabama state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=al", "--dry-run"])).toEqual({
      dryRun: true,
      state: "AL"
    });
  });

  it("accepts the Missouri state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=mo", "--dry-run"])).toEqual({
      dryRun: true,
      state: "MO"
    });
  });

  it("accepts the Oklahoma state batch", () => {
    expect(parseLiveCliArguments(["run", "--state=ok", "--dry-run"])).toEqual({
      dryRun: true,
      state: "OK"
    });
  });

  it("rejects an unsupported state", () => {
    expect(() => parseLiveCliArguments(["run", "--state=WY", "--dry-run"])).toThrow(
      CliArgumentError
    );
  });
});
