import {injectCostsAndLocomotion, type PowerCosts} from "../karma-power-stats.ts";
import {locomotionStats} from "../common-power-info.ts";

const inkFighterCosts: [PowerCosts, PowerCosts, PowerCosts, PowerCosts] = [
    {attackCost: 5, defenseCost: 5, comboCost: 7, signatureCost: 10},
    {attackCost: 7, defenseCost: 7, comboCost: 9, signatureCost: 13},
    {attackCost: 10, defenseCost: 10, comboCost: 12, signatureCost: 16},
    {attackCost: 15, defenseCost: 15, comboCost: 17, signatureCost: 21},

]
const inkFighterTier1Effects = [
    {"name": "Summon", "effect": "Keep your weapon summoned for 1 turn and attack without using KP."},
    {"name": "Sigil Control", "effect": "After an attack, flip a coin. If tails, reduce PBP by 2."}
]
const inkFighterTier2Effects = [
    {"name": "Summon", "effect": "Keep your weapon summoned for 2 turns and attack without using KP."},
    {"name": "Sigil Control", "effect": "After an attack, flip a coin. If tails, reduce PBP by 4."}
]
const meleeTier1Effects = [...inkFighterTier1Effects, {"name": "Pushy", "effect": "Automatically pass a push Quick Action after an attack."}]
const meleeTier2Effects = [...inkFighterTier2Effects, {"name": "Pushy", "effect": "Automatically pass a push Quick Action after an attack and deal 2 damage."}]
const projectileTier1Effects = [...inkFighterTier1Effects, {"name": "Fire Power", effect: "Your attack also hits a second enemy for 5% damage."}]
const projectileTier2Effects = [...inkFighterTier2Effects, {"name": "Fire Power", effect: "Your attack also hits a second enemy for 8% damage."}]
const animalTier1Effects = [...inkFighterTier1Effects, {"name": "Intimidate", effect: "After an attack, automatically cause an enemy to move back 1 square."}]
const animalTier2Effects = [...inkFighterTier2Effects, {"name": "Intimidate", effect: "After an attack, automatically cause an enemy to move back 2 squares."}]
const bodyTier1Effects = [...inkFighterTier1Effects, {name: "Body Understanding", effect: "After an attack, increase your HP by 2 (up to cap)."}]
const bodyTier2Effects = [...inkFighterTier2Effects, {name: "Body Understanding", effect: "After an attack, increase your HP by 4 (up to cap)."}]
const elementalTier1Effects = [...inkFighterTier1Effects, {name: "Flashy Fighting", effect: "After an attack, gain +2 KP (up to cap)."}]
const elementalTier2Effects = [...inkFighterTier2Effects, {name: "Flashy Fighting", effect: "After an attack, gain +4 KP (up to cap)."}]
export const inkFighterPowerStats = {
    Melee: injectCostsAndLocomotion([
        {attackDamage: 4, attackRange: "0-1", comboDamage: 5, comboRange: "3", defenseEffectModifier: 2, signatureDamage: 6, signatureRange: "2-3"},
        {attackDamage: 8, attackRange: "0-2", comboDamage: 9, comboRange: "2-3", defenseEffectModifier: 3, signatureDamage: 10, signatureRange: "1-3"},
        {attackDamage: 13, attackRange: "0-3", comboDamage: 14, comboRange: "0-3", defenseEffectModifier: 4, signatureDamage: 15, signatureRange: "1-4"},
        {attackDamage: 19, attackRange: "0-4", comboDamage: 20, comboRange: "0-4", defenseEffectModifier: 5, signatureDamage: 21, signatureRange: "1-5"}
    ], locomotionStats, inkFighterCosts, [meleeTier1Effects, meleeTier2Effects]),
    Projectile: injectCostsAndLocomotion([
        {attackDamage: 3, attackRange: "3-4", comboDamage: 4, comboRange: "4", defenseEffectModifier: 3, signatureDamage: 6, signatureRange: "1-5"},
        {attackDamage: 7, attackRange: "3-5", comboDamage: 8, comboRange: "3-4", defenseEffectModifier: 4, signatureDamage: 10, signatureRange: "1-6"},
        {attackDamage: 12, attackRange: "2-5", comboDamage: 13, comboRange: "3-5", defenseEffectModifier: 5, signatureDamage: 15, signatureRange: "1-7"},
        {attackDamage: 18, attackRange: "2-6", comboDamage: 19, comboRange: "3-6", defenseEffectModifier: 6, signatureDamage: 21, signatureRange: "1-8"}
    ], locomotionStats, inkFighterCosts, [projectileTier1Effects, projectileTier2Effects]),
    Animal: injectCostsAndLocomotion([
        {attackDamage: 4, attackRange: "2-4", comboDamage: 4, comboRange: "4", defenseEffectModifier: 3, signatureDamage: 5, signatureRange: "1-5"},
        {attackDamage: 8, attackRange: "1-4", comboDamage: 8, comboRange: "3-4", defenseEffectModifier: 4, signatureDamage: 9, signatureRange: "1-6"},
        {attackDamage: 13, attackRange: "0-4", comboDamage: 13, comboRange: "3-5", defenseEffectModifier: 5, signatureDamage: 14, signatureRange: "0-6"},
        {attackDamage: 19, attackRange: "0-5", comboDamage: 19, comboRange: "2-5", defenseEffectModifier: 6, signatureDamage: 20, signatureRange: "0-7"}
    ], locomotionStats, inkFighterCosts, [animalTier1Effects, animalTier2Effects]),
    Body: injectCostsAndLocomotion([
        {attackDamage: 4, attackRange: "0-2", comboDamage: 4, comboRange: "0-3", defenseEffectModifier: 4, signatureDamage: 6, signatureRange: "1-2"},
        {attackDamage: 8, attackRange: "0-3", comboDamage: 8, comboRange: "0-4", defenseEffectModifier: 5, signatureDamage: 10, signatureRange: "1-3"},
        {attackDamage: 13, attackRange: "0-4", comboDamage: 13, comboRange: "3-5", defenseEffectModifier: 6, signatureDamage: 15, signatureRange: "0-6"},
        {attackDamage: 19, attackRange: "0-5", comboDamage: 19, comboRange: "2-5", defenseEffectModifier: 7, signatureDamage: 21, signatureRange: "0-7"}
    ], locomotionStats, inkFighterCosts, [bodyTier1Effects, bodyTier2Effects]),
    Elemental: injectCostsAndLocomotion([
        {attackDamage: 5, attackRange: "0-1", comboDamage: 5, comboRange: "0-2", defenseEffectModifier: 1, signatureDamage: 6, signatureRange: "1-4"},
        {attackDamage: 9, attackRange: "0-2", comboDamage: 9, comboRange: "0-3", defenseEffectModifier: 2, signatureDamage: 10, signatureRange: "1-5"},
        {attackDamage: 15, attackRange: "0-3", comboDamage: 15, comboRange: "0-4", defenseEffectModifier: 3, signatureDamage: 16, signatureRange: "1-6"},
        {attackDamage: 15, attackRange: "0-4", comboDamage: 15, comboRange: "0-5", defenseEffectModifier: 4, signatureDamage: 16, signatureRange: "0-6"}
    ], locomotionStats, inkFighterCosts, [elementalTier1Effects, elementalTier2Effects])
};