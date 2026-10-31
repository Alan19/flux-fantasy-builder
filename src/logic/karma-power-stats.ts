import type {KarmaStudy} from "./save-data.ts";
import {escapeArtistPowerStats} from "./karma-power/escape-artists.ts";
import {inkFighterPowerStats} from "./karma-power/ink-fighter.ts";

import {clockbotStats} from "./karma-power/clockbot-stats.ts";
import {type AdvancedEffect, type LocomotionStats, locomotionStats} from "./common-power-info.ts";
import {bodyguardTier1Effects, bodyguardTier2Effects, disrupterTier1Effects, disrupterTier2Effects, operativeTier1Effects, operativeTier2Effects, scoutTier1Effects, scoutTier2Effects, specialAgentCosts, tinkerTier1Effects, tinkerTier2Effects} from "./karma-power/special-agents.ts";

export type PowerCosts = {
    attackCost: number,
    defenseCost: number,
    comboCost: number,
    signatureCost: number,
}

export interface PowerDamageStats {
    attackDamage: number,
    attackRange: string,
    defenseEffectModifier: number,
    comboDamage: number,
    comboRange: string,
    advancedEffectOptions?: AdvancedEffect[],
    signatureDamage: number,
    signatureRange: string,
}

export type PowerStats = PowerDamageStats & PowerCosts & LocomotionStats

export const karmaPowerStats: Record<KarmaStudy, [PowerStats, PowerStats, PowerStats, PowerStats]> = {
    ...escapeArtistPowerStats,
    ...inkFighterPowerStats,
    Scout: injectCostsAndLocomotion([
        {"attackDamage":4,"attackRange":"2-3","comboDamage":5,"comboRange":"1-2","defenseEffectModifier":2,"signatureDamage":4,"signatureRange":"0-5"},
        {"attackDamage":7,"attackRange":"1-3","comboDamage":8,"comboRange":"1-3","defenseEffectModifier":3,"signatureDamage":7,"signatureRange":"0-6"},
        {"attackDamage":11,"attackRange":"0-3","comboDamage":12,"comboRange":"1-4","defenseEffectModifier":4,"signatureDamage":11,"signatureRange":"0-7"},
        {"attackDamage":16,"attackRange":"0-4","comboDamage":17,"comboRange":"1-5","defenseEffectModifier":5,"signatureDamage":16,"signatureRange":"0-8"}
    ], locomotionStats, specialAgentCosts, [scoutTier1Effects, scoutTier2Effects]),
    Disrupter: injectCostsAndLocomotion([
        {"attackDamage":5,"attackRange":"1-2","comboDamage":5,"comboRange":"1-4","defenseEffectModifier":2,"signatureDamage":6,"signatureRange":"0-2"},
        {"attackDamage":8,"attackRange":"1-3","comboDamage":8,"comboRange":"0-4","defenseEffectModifier":3,"signatureDamage":9,"signatureRange":"0-3"},
        {"attackDamage":12,"attackRange":"1-4","comboDamage":12,"comboRange":"0-5","defenseEffectModifier":4,"signatureDamage":11,"signatureRange":"0-4"},
        {"attackDamage":17,"attackRange":"1-5","comboDamage":17,"comboRange":"0-6","defenseEffectModifier":5,"signatureDamage":16,"signatureRange":"0-5"}
    ], locomotionStats, specialAgentCosts, [disrupterTier1Effects, disrupterTier2Effects]),
    Bodyguard: injectCostsAndLocomotion([
        {"attackDamage":4,"attackRange":"0-1","comboDamage":4,"comboRange":"1-3","defenseEffectModifier":4,"signatureDamage":7,"signatureRange":"0-4"},
        {"attackDamage":7,"attackRange":"0-2","comboDamage":7,"comboRange":"1-4","defenseEffectModifier":5,"signatureDamage":10,"signatureRange":"0-5"},
        {"attackDamage":11,"attackRange":"0-3","comboDamage":11,"comboRange":"0-4","defenseEffectModifier":6,"signatureDamage":14,"signatureRange":"0-6"},
        {"attackDamage":16,"attackRange":"0-4","comboDamage":16,"comboRange":"0-5","defenseEffectModifier":7,"signatureDamage":19,"signatureRange":"0-7"}
    ], locomotionStats, specialAgentCosts, [bodyguardTier1Effects, bodyguardTier2Effects]),
    Operative: injectCostsAndLocomotion([
        {"attackDamage":3,"attackRange":"0-5","comboDamage":5,"comboRange":"1-2","defenseEffectModifier":2,"signatureDamage":6,"signatureRange":"4-5"},
        {"attackDamage":8,"attackRange":"0-6","comboDamage":8,"comboRange":"1-3","defenseEffectModifier":3,"signatureDamage":9,"signatureRange":"3-5"},
        {"attackDamage":12,"attackRange":"0-7","comboDamage":12,"comboRange":"1-4","defenseEffectModifier":4,"signatureDamage":13,"signatureRange":"3-6"},
        {"attackDamage":17,"attackRange":"0-8","comboDamage":17,"comboRange":"1-5","defenseEffectModifier":5,"signatureDamage":18,"signatureRange":"2-6"}
    ], locomotionStats, specialAgentCosts, [operativeTier1Effects, operativeTier2Effects]),
    Tinker: injectCostsAndLocomotion([
        {"attackDamage":4,"attackRange":"0-4","comboDamage":7,"comboRange":"1-2","defenseEffectModifier":1,"signatureDamage":6,"signatureRange":"3-5"},
        {"attackDamage":7,"attackRange":"0-5","comboDamage":10,"comboRange":"1-3","defenseEffectModifier":2,"signatureDamage":9,"signatureRange":"2-5"},
        {"attackDamage":12,"attackRange":"0-6","comboDamage":14,"comboRange":"1-4","defenseEffectModifier":3,"signatureDamage":13,"signatureRange":"2-6"},
        {"attackDamage":17,"attackRange":"0-7","comboDamage":19,"comboRange":"1-5","defenseEffectModifier":4,"signatureDamage":18,"signatureRange":"1-6"}
    ], locomotionStats, specialAgentCosts, [tinkerTier1Effects, tinkerTier2Effects]),
    ...clockbotStats
}

export function injectCostsAndLocomotion(stats: [PowerDamageStats, PowerDamageStats, PowerDamageStats, PowerDamageStats],
                                  locomotionStats: [LocomotionStats, LocomotionStats, LocomotionStats, LocomotionStats],
                                  costs: [PowerCosts, PowerCosts, PowerCosts, PowerCosts],
                                  effects: [AdvancedEffect[], AdvancedEffect[]]): [PowerStats, PowerStats, PowerStats, PowerStats] {
    const injectedStats = stats.map<PowerStats>((value, index) => ({...value, ...locomotionStats[index], ...costs[index]})) as [PowerStats, PowerStats, PowerStats, PowerStats];
    injectedStats[2].advancedEffectOptions = effects[0];
    injectedStats[3].advancedEffectOptions = effects[1];
    return injectedStats;
}