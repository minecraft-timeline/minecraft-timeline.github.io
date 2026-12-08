import type { NaiveVersion } from "..";

export const upcomings: NaiveVersion[] = [
  {
    title: "First Drop 2027",
    subtitle: "27.10",
    possibleDate: "Q1 2027",
    type: "drop",
    icon: "/bedrock/version_27_10.png",
    learnMore: "@First_Drop_2027",
    mainFeatures: [
      { text: "Throwing Discs in Copper, Iron, Golden, Diamond and Netherite tiers" },
      { text: "Throwing Discs pierce entities, return like a boomerang and ricochet off surfaces" },
      { text: "Off-hand parity with Java Edition: any item can be held in the off-hand" }
    ],
    minorFeatures: [
      { text: "Off-hand slot visible on the HUD" },
      { text: "Shields are activated by using them instead of sneaking" }
    ]
  }
] as const;