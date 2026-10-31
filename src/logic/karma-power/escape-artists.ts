import {injectCostsAndLocomotion, type PowerCosts} from "../karma-power-stats.ts";
import {locomotionStats} from "../common-power-info.ts";

const escapeArtistCosts: [PowerCosts, PowerCosts, PowerCosts, PowerCosts] = [
    {attackCost: 5, defenseCost: 5, comboCost: 7, signatureCost: 10},
    {attackCost: 10, defenseCost: 10, comboCost: 14, signatureCost: 20},
    {attackCost: 15, defenseCost: 15, comboCost: 19, signatureCost: 25},
    {attackCost: 30, defenseCost: 30, comboCost: 38, signatureCost: 50},
]
const clockworkTier1Effects = [
    {name: "Clockwork Smarts", effect: "Increase the range of the attack you just used by 1 after you land an attack."},
    {name: "Clockwork Advantage", effect: "Reduce Karma Surge KP cost on the next turn by 20%."},
    {name: "Sneaky Feet", effect: "Automatically pass a trip Quick Action after you land an attack and deal 2 damage."}];
const clockworkTier2Effects = [
    {name: "Clockwork Smarts", effect: "Increase the range of the attack you just used by 2 after you land an attack."},
    {name: "Clockwork Advantage", effect: "Reduce Karma Surge KP cost on the next turn by 50%."},
    {name: "Sneaky Feet", effect: "Automatically pass a trip Quick Action after you land an attack and deal 2 damage."}];
const creativeTier1Effects = [
    {name: "Creative Strategy", effect: "Reduce Perception threshold by 25% after you land an attack."},
    {name: "Creative Advantage", effect: "Reduce Split Attack threshold by 5 for 1 turn after you land an attack."},
    {name: "Tongue Lashing", effect: "Automatically pass a taunt Quick Action after you land an attack."}
]
const creativeTier2Effects = [
    {name: "Creative Strategy", effect: "Reduce Perception threshold by 50% after you land an attack."},
    {name: "Creative Advantage", effect: "Reduce Split Attack threshold by 8 for 1 turn after you land an attack."},
    {name: "Tongue Lashing", effect: "Automatically pass a taunt Quick Action after you land an attack and deal 2 damage."}
]
const bioTier1Effects = [{name: "Bio Knowledge", effect: "After an attack, flip a coin. If tails, gain 1 Med Kit."},
    {name: "Fast Heal", effect: "After an attack, increase your HP or a nearby ally’s HP by 2 (up to cap)."},
    {name: "Nature Control", effect: "Automatically control a nearby animal or plant to deal 1 damage after you land an attack."}]
const bioTier2Effects = [{name: "Bio Knowledge", effect: "After an attack, flip a coin. If tails, gain 2 Med Kits."},
    {name: "Fast Heal", effect: "After an attack, increase your HP or a nearby ally’s HP by 4 (up to cap)."},
    {name: "Nature Control", effect: "Automatically control a nearby animal or plant to deal 2 damage after you land an attack."}]
const machineTier1Effects = [{name: "Brains and Brawn", effect: "After an attack, automatically perform a non-karma attack for half damage."},
    {name: "Payback Be Gone", effect: "After an attack, transfer 3 PBP to a nearby Clockbot or electronic device."},
    {name: "Machine Control", effect: "Automatically control a nearby electronic device to deal 1 damage after you land an attack."}]
const machineTier2Effects = [{name: "Brains and Brawn", effect: "After an attack, automatically perform a non-karma attack for half damage."},
    {name: "Payback Be Gone", effect: "After an attack, transfer 5 PBP to a nearby Clockbot or electronic device."},
    {name: "Machine Control", effect: "Automatically control a nearby electronic device to deal 2 damage after you land an attack."}]
const quantumTier1Effects = [{"name": "Teleport", "effect": "After each attack, teleport to a square next to an ally."},
    {"name": "Shove", "effect": "Automatically pass a push Quick Action after an attack."},
    {"name": "Mind Control", "effect": "After an attack, flip a coin. If tails, the enemy deals 2 damage to themselves."}]
const quantumTier2Effects = [{"name": "Teleport", "effect": "After each attack, teleport to a square next to an ally or enemy."},
    {"name": "Shove", "effect": "Automatically pass a push Quick Action after an attack and deal 2 damage."},
    {"name": "Mind Control", "effect": "After an attack, flip a coin. If tails, the enemy deals 3 damage to themselves."}]

export const escapeArtistPowerStats = {
    "Clockwork Karmastry": injectCostsAndLocomotion([
        {attackDamage: 4, attackRange: "1-2", defenseEffectModifier: 1, comboDamage: 5, comboRange: "2", signatureDamage: 7, signatureRange: "0-1"},
        {attackDamage: 8, attackRange: "1-2", defenseEffectModifier: 2, comboDamage: 10, comboRange: "2", signatureDamage: 14, signatureRange: "0-1"},
        {attackDamage: 14, attackRange: "1-3", defenseEffectModifier: 3, comboDamage: 16, comboRange: "1-2", signatureDamage: 20, signatureRange: "0-1", advancedEffectOptions: clockworkTier1Effects},
        {attackDamage: 28, attackRange: "1-3", defenseEffectModifier: 4, comboDamage: 32, comboRange: "1-2", signatureDamage: 40, signatureRange: "0-1", advancedEffectOptions: clockworkTier2Effects},
    ], locomotionStats, escapeArtistCosts, [clockworkTier1Effects, clockworkTier2Effects]),
    "Creative Karmastry": injectCostsAndLocomotion([
        {attackDamage: 4, attackRange: "0-2", defenseEffectModifier: 3, comboDamage: 5, comboRange: "1", signatureDamage: 6, signatureRange: "1-2"},
        {attackDamage: 8, attackRange: "0-2", defenseEffectModifier: 4, comboDamage: 5, comboRange: "1", signatureDamage: 6, signatureRange: "1-2"},
        {attackDamage: 14, attackRange: "0-2", defenseEffectModifier: 5, comboDamage: 5, comboRange: "1", signatureDamage: 6, signatureRange: "1-2"},
        {attackDamage: 28, attackRange: "0-2", defenseEffectModifier: 6, comboDamage: 5, comboRange: "1", signatureDamage: 6, signatureRange: "1-2"},
    ], locomotionStats, escapeArtistCosts, [creativeTier1Effects, creativeTier2Effects]),
    "Bio Karmastry": injectCostsAndLocomotion([
        {attackDamage: 3, attackRange: "1-3", defenseEffectModifier: 4, comboDamage: 4, comboRange: "1-2", signatureDamage: 5, signatureRange: "0-3"},
        {attackDamage: 6, attackRange: "1-3", comboDamage: 8, comboRange: "1-2", defenseEffectModifier: 5, signatureDamage: 10, signatureRange: "0-3"},
        {attackDamage: 12, attackRange: "1-4", comboDamage: 14, comboRange: "1-3", defenseEffectModifier: 6, signatureDamage: 16, signatureRange: "0-4"},
        {attackDamage: 24, attackRange: "1-4", comboDamage: 32, comboRange: "1-3", defenseEffectModifier: 7, signatureDamage: 38, signatureRange: "0-4"},
    ], locomotionStats, escapeArtistCosts, [bioTier1Effects, bioTier2Effects]),
    "Machine Karmastry": injectCostsAndLocomotion([
        {attackDamage: 3, attackRange: "3-4", comboDamage: 3, comboRange: "2-4", defenseEffectModifier: 3, signatureDamage: 4, signatureRange: "0-4"},
        {attackDamage: 6, attackRange: "3-4", comboDamage: 6, comboRange: "2-4", defenseEffectModifier: 4, signatureDamage: 8, signatureRange: "0-4"},
        {attackDamage: 12, attackRange: "2-4", comboDamage: 12, comboRange: "1-4", defenseEffectModifier: 5, signatureDamage: 16, signatureRange: "0-5"},
        {attackDamage: 24, attackRange: "2-4", comboDamage: 24, comboRange: "1-4", defenseEffectModifier: 6, signatureDamage: 32, signatureRange: "0-5"}
    ], locomotionStats, escapeArtistCosts, [machineTier1Effects, machineTier2Effects]),
    "Quantum Karmastry": injectCostsAndLocomotion([
        {attackDamage: 5, attackRange: "1", comboDamage: 5, comboRange: "2", defenseEffectModifier: 1, signatureDamage: 7, signatureRange: "0"},
        {attackDamage: 10, attackRange: "1", comboDamage: 10, comboRange: "2", defenseEffectModifier: 2, signatureDamage: 14, signatureRange: "0"},
        {attackDamage: 16, attackRange: "1-2", comboDamage: 16, comboRange: "1-2", defenseEffectModifier: 3, signatureDamage: 20, signatureRange: "0-1"},
        {attackDamage: 32, attackRange: "1-2", comboDamage: 32, comboRange: "1-2", defenseEffectModifier: 4, signatureDamage: 40, signatureRange: "0-1"}
    ], locomotionStats, escapeArtistCosts, [quantumTier1Effects, quantumTier2Effects])
};