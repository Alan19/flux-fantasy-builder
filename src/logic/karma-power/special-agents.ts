import {commonAdvancedEffects} from "../common-power-info.ts";
import type {PowerCosts} from "../karma-power-stats.ts";

export const specialAgentCosts: [PowerCosts, PowerCosts, PowerCosts, PowerCosts] = [
    {attackCost: 5, defenseCost: 5, comboCost: 7, signatureCost: 10},
    {attackCost: 8, defenseCost: 8, comboCost: 10, signatureCost: 14},
    {attackCost: 12, defenseCost: 12, comboCost: 14, signatureCost: 18},
    {attackCost: 17, defenseCost: 17, comboCost: 19, signatureCost: 22},
]
const specialAgentTier1Effects = [
    ...commonAdvancedEffects[0],
    {"name": "Back Up", "effect": "After an attack, automatically call for backup that deals 2 damage to an enemy."},
    {"name": "Tech Mastery", "effect": "After an attack, flip a coin. If tails, reduce PBP by 3."}
]
const specialAgentTier2Effects = [
    ...commonAdvancedEffects[1],
    {"name": "Back Up", "effect": "After an attack, automatically call for backup that deals 3 damage to an enemy."},
    {"name": "Tech Mastery", "effect": "After an attack, flip a coin. If tails, reduce PBP by 5."}
]
export const scoutTier1Effects = [...specialAgentTier1Effects, {name: "Positioning", effect: "After each attack, teleport to a square next to an ally."}]
export const scoutTier2Effects = [...specialAgentTier2Effects, {name: "Positioning", effect: "After each attack, teleport to a square next to an ally or enemy."}]
export const disrupterTier1Effects = [...specialAgentTier1Effects, {name: "Overwhelm", effect: "After an attack, automatically cause an enemy to move back 1 square."}]
export const disrupterTier2Effects = [...specialAgentTier2Effects, {name: "Overwhelm", effect: "After an attack, automatically cause an enemy to move back 1 square."}]
export const bodyguardTier1Effects = [...specialAgentTier1Effects, {name: "Damage Control", effect: "After an attack, increase your HP or a nearby ally’s HP by 2 (up to cap)."}]
export const bodyguardTier2Effects = [...specialAgentTier2Effects, {name: "Damage Control", effect: "After an attack, increase your HP or a nearby ally’s HP by 4 (up to cap)."}]
export const operativeTier1Effects = [...specialAgentTier1Effects, {name: "Interrogate", effect: "Reduce Perception threshold by 25% after you land an attack."}]
export const operativeTier2Effects = [...specialAgentTier2Effects, {name: "Interrogate", effect: "Reduce Perception threshold by 25% after you land an attack."}]
export const tinkerTier1Effects = [...specialAgentTier1Effects, {name: "Electronic Control", effect: "Automatically control a nearby electronic device to deal 2 damage after you land an attack."}]
export const tinkerTier2Effects = [...specialAgentTier2Effects, {name: "Electronic Control", effect: "Automatically control a nearby electronic device to deal 3 damage after you land an attack."}]