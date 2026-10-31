export type LocomotionStats = {
    locomotionCost: number,
    locomotionModifier: number
}
export const locomotionStats: [LocomotionStats, LocomotionStats, LocomotionStats, LocomotionStats] = [
    {locomotionCost: 3, locomotionModifier: 1},
    {locomotionCost: 5, locomotionModifier: 2},
    {locomotionCost: 7, locomotionModifier: 3},
    {locomotionCost: 9, locomotionModifier: 4},
]
export type AdvancedEffect = { name: string, effect: string }
export const commonAdvancedEffects: [AdvancedEffect[], AdvancedEffect[]] = [
    [
        {name: "Environment", effect: "Reduce enemy movement by 1 for 1 turn after you land an attack."},
        {name: "Enemy Attack", effect: "Reduce an enemy’s attack damage by 1 for 1 turn after you land an attack."},
        {name: "Enemy Defense", effect: "Reduce an enemy’s defense by 1 for 1 turn after you land an attack."},
        {name: "Enemy Signature Move", effect: "Reduce an enemy’s Signature Move damage by 1 for 1 turn after you land an attack."},
        {name: "Loot", effect: "After an attack, flip a coin. If heads, gain 2 Merits."}
    ],
    [
        {name: "Environment", effect: "Reduce enemy movement by 2 for 1 turn after you land an attack."},
        {name: "Enemy Attack", effect: "Reduce an enemy’s attack damage by 2 for 1 turn after you land an attack."},
        {name: "Enemy Defense", effect: "Reduce an enemy’s defense by 2 for 1 turn after you land an attack."},
        {name: "Enemy Signature Move", effect: "Reduce an enemy’s Signature Move damage by 2 for 1 turn after you land an attack."},
        {name: "Loot", effect: "After an attack, flip a coin. If heads, gain 5 Merits."}
    ]
]