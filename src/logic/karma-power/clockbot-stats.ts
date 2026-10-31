import {injectCostsAndLocomotion, type PowerCosts} from "../karma-power-stats.ts";
import {commonAdvancedEffects, locomotionStats} from "../common-power-info.ts";

const clockbotCosts: [PowerCosts, PowerCosts, PowerCosts, PowerCosts] = [
    {attackCost: 5, defenseCost: 5, comboCost: 7, signatureCost: 10},
    {attackCost: 9, defenseCost: 9, comboCost: 11, signatureCost: 15},
    {attackCost: 14, defenseCost: 14, comboCost: 17, signatureCost: 22},
    {attackCost: 22, defenseCost: 22, comboCost: 25, signatureCost: 30},
]
const clockbotTier1Effects = [
    ...commonAdvancedEffects[0],
    {name: "Karma Control", effect: "After an attack, flip a coin. If tails, increase karma points by 5."},
    {name: "Discharge", effect: "After an attack, discharge built-up karma to deal 4 damage to nearby enemies."}
]
const clockbotTier2Effects = [
    ...commonAdvancedEffects[0],
    {name: "Karma Control", effect: "After an attack, flip a coin. If tails, increase karma points by 8."},
    {name: "Discharge", effect: "After an attack, discharge built-up karma to deal 4 damage to nearby enemies."}
]
const decoyTier1Effects = [...clockbotTier1Effects, {name: "Decoy", effect: "Create a decoy bot that absorbs 25% of the next incoming damage."}]
const decoyTier2Effects = [...clockbotTier2Effects, {name: "Decoy", effect: "Create a decoy bot that absorbs 50% of the next incoming damage."}]
const karmastryAssistTier1Effects = [...clockbotTier1Effects, {name: "Karma Spark", effect: "Grant a nearby ally +2 KP after your attack."}]
const karmastryAssistTier2Effects = [...clockbotTier2Effects, {name: "Karma Spark", effect: "Grant a nearby ally +4 KP after your attack."}]
const medicalTier1Effects = [...clockbotTier1Effects, {name: "Medical Healing", effect: "Each attack heals you or a teammate for 5 HP (up to cap)."}]
const medicalTier2Effects = [...clockbotTier2Effects, {name: "Medical Healing", effect: "Each attack heals you or a teammate for 8 HP (up to cap)."}]
const heavyTier1Effects = [...clockbotTier1Effects, {name: "Bulk Up", effect: "After an attack, flip a coin. If tails, increase karma points by 5."}]
const heavyTier2Effects = [...clockbotTier2Effects, {name: "Bulk Up", effect: "After an attack, flip a coin. If tails, increase karma points by 8."}]
const experimentalTier1Effects = [...clockbotTier1Effects, {name: "Aura", effect: "Reduce Perception threshold by 25% after you land an attack."}]
const experimentalTier2Effects = [...clockbotTier2Effects, {name: "Aura", effect: "Reduce Perception threshold by 50% after you land an attack."}]
export const clockbotStats = {
    "D-Type (Decoy)": injectCostsAndLocomotion([
        {"attackDamage": 3, "attackRange": "2-3", "comboDamage": 4, "comboRange": "0-2", "defenseEffectModifier": 4, "signatureDamage": 5, "signatureRange": "1-3"},
        {"attackDamage": 7, "attackRange": "2-3", "comboDamage": 8, "comboRange": "0-2", "defenseEffectModifier": 5, "signatureDamage": 9, "signatureRange": "1-3"},
        {"attackDamage": 14, "attackRange": "1-3", "comboDamage": 16, "comboRange": "0-3", "defenseEffectModifier": 6, "signatureDamage": 18, "signatureRange": "1-4"},
        {"attackDamage": 21, "attackRange": "1-3", "comboDamage": 23, "comboRange": "0-3", "defenseEffectModifier": 7, "signatureDamage": 25, "signatureRange": "1-4"}
    ], locomotionStats, clockbotCosts, [decoyTier1Effects, decoyTier2Effects]),
    "K-Type (Karmastry-Assist)": injectCostsAndLocomotion([
        {"attackDamage": 5, "attackRange": "1-2", "comboDamage": 5, "comboRange": "0-5", "defenseEffectModifier": 2, "signatureDamage": 6, "signatureRange": "0-1"},
        {"attackDamage": 9, "attackRange": "1-2", "comboDamage": 8, "comboRange": "0-5", "defenseEffectModifier": 3, "signatureDamage": 1, "signatureRange": "0"},
        {"attackDamage": 18, "attackRange": "1-3", "comboDamage": 16, "comboRange": "0-6", "defenseEffectModifier": 4, "signatureDamage": 20, "signatureRange": "0-2"},
        {"attackDamage": 25, "attackRange": "1-3", "comboDamage": 23, "comboRange": "0-6", "defenseEffectModifier": 5, "signatureDamage": 27, "signatureRange": "0-2"}
    ], locomotionStats, clockbotCosts, [karmastryAssistTier1Effects, karmastryAssistTier2Effects]),
    "M-Type (Medical)": injectCostsAndLocomotion([
        {"attackDamage": 3, "attackRange": "0-2", "comboDamage": 4, "comboRange": "1-2", "defenseEffectModifier": 5, "signatureDamage": 5, "signatureRange": "2-3"},
        {"attackDamage": 7, "attackRange": "0-2", "comboDamage": 8, "comboRange": "1-2", "defenseEffectModifier": 6, "signatureDamage": 9, "signatureRange": "2-3"},
        {"attackDamage": 14, "attackRange": "0-3", "comboDamage": 16, "comboRange": "1-3", "defenseEffectModifier": 7, "signatureDamage": 18, "signatureRange": "1-3"},
        {"attackDamage": 21, "attackRange": "0-3", "comboDamage": 23, "comboRange": "1-3", "defenseEffectModifier": 8, "signatureDamage": 25, "signatureRange": "1-3"}
    ], locomotionStats, clockbotCosts, [medicalTier1Effects, medicalTier2Effects]),
    "H-Type (Heavy)": injectCostsAndLocomotion([
        {"attackDamage": 5, "attackRange": "0-1", "comboDamage": 5, "comboRange": "1-3", "defenseEffectModifier": 3, "signatureDamage": 6, "signatureRange": "2-4"},
        {"attackDamage": 9, "attackRange": "0-1", "comboDamage": 9, "comboRange": "1-3", "defenseEffectModifier": 4, "signatureDamage": 10, "signatureRange": "2-4"},
        {"attackDamage": 18, "attackRange": "0-2", "comboDamage": 18, "comboRange": "1-4", "defenseEffectModifier": 5, "signatureDamage": 20, "signatureRange": "1-4"},
        {"attackDamage": 25, "attackRange": "0-2", "comboDamage": 25, "comboRange": "1-4", "defenseEffectModifier": 6, "signatureDamage": 27, "signatureRange": "1-4"}
    ], locomotionStats, clockbotCosts, [heavyTier1Effects, heavyTier2Effects]),
    "X-Type (Experimental)": injectCostsAndLocomotion([
        {"attackDamage": 4, "attackRange": "1-3", "comboDamage": 5, "comboRange": "0-1", "defenseEffectModifier": 1, "signatureDamage": 8, "signatureRange": "3-6"},
        {"attackDamage": 8, "attackRange": "1-3", "comboDamage": 9, "comboRange": "0-1", "defenseEffectModifier": 2, "signatureDamage": 12, "signatureRange": "3-6"},
        {"attackDamage": 16, "attackRange": "1-4", "comboDamage": 18, "comboRange": "0-2", "defenseEffectModifier": 3, "signatureDamage": 24, "signatureRange": "2-6"},
        {"attackDamage": 23, "attackRange": "1-4", "comboDamage": 25, "comboRange": "0-2", "defenseEffectModifier": 4, "signatureDamage": 31, "signatureRange": "2-6"}
    ], locomotionStats, clockbotCosts, [experimentalTier1Effects, experimentalTier2Effects])
};