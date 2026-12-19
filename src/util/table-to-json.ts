import Papa from 'papaparse';
import type {PowerDamageStats} from "../logic/karma-power-stats.ts";


const csv = Papa.parse(`Power Type,KP Cost,Damage,Range,Effect
Attack,22,23,1-4,Pick Effect from chart
Defense,22,-,-,+4 to DEF on next turn.
Combo,25,25,0-2,Same Effect as Attack
Signature,30,31,2-6,Same Effect as Attack`, {header: true}).data;

const attack = csv.find(row => row['Power Type'] === "Attack")
const defense = csv.find(row => row['Power Type'] === "Defense")
const combo = csv.find(row => row['Power Type'] === "Combo")
const signature = csv.find(row => row['Power Type'] === "Signature")
const locomotion = csv.find(row => row['Power Type'] === "Locomotion")
const outputJSON: PowerDamageStats = {attackDamage: Number(attack.Damage), attackRange: attack.Range, comboDamage: Number(combo.Damage), comboRange: combo.Range, defenseEffectModifier: Number(defense.Effect.charAt(1)), signatureDamage: Number(signature.Damage), signatureRange: signature.Range}
console.debug(JSON.stringify(outputJSON))

const effects = Papa.parse(`name*effect
Summon*Keep your weapon summoned for 1 turn and attack without using KP.
Pushy*Automatically pass a push Quick Action after an attack.
Sigil Control*After an attack, flip a coin. If tails, reduce PBP by 2.`, {header: true, delimiter: '*'})
console.debug(JSON.stringify(effects.data))