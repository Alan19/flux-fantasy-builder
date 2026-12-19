import {type KarmaStudy, type PowerKit, PowerTiers} from "../../logic/save-data.ts";
import {db} from "../../logic/data-store.ts";
import {karmaPowerStats} from "../../logic/karma-power-stats.ts";
import {useState} from "react";

export function KarmastryPowerKit(props: Readonly<{ powerKit: PowerKit & { characterID: string, tier: PowerTiers }, tier: PowerTiers, id: string, study: KarmaStudy }>) {
    const karmaPowerStatsForTier = karmaPowerStats[props.study][props.tier];
    const [chosenEffect, setChosenEffect] = useState(props.powerKit.effect)
    console.debug(karmaPowerStatsForTier)
    return <>
        <h5 className={'bold upper center-align'}><i>keyboard_arrow_down</i>Tier {props.tier}</h5>
        <table>
            <thead>
            <tr>
                <th>Power Name</th>
                <th className={"min"}>KP Cost</th>
                <th className={"min"}>Damage</th>
                <th className={"min"}>Range</th>
                <th>Effect</th>
                <th>Power Description</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td className={"small-width"}>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.attackName} onChange={event => db.powers.update([props.id, props.tier], {attackName: event.target.value})}/>
                        <label>Attack Name</label>
                    </div>
                </td>
                <td>{karmaPowerStatsForTier.attackCost}</td>
                <td>{karmaPowerStatsForTier.attackDamage}</td>
                <td>{karmaPowerStatsForTier.attackRange}</td>
                <td>
                    {(props.tier >= PowerTiers.ADVANCED1) &&
                        <div className="field suffix border small">
                            <select value={props.powerKit.effect} onChange={event => db.powers.update([props.id, props.tier], {effect: event.target.value})}>
                                {karmaPowerStatsForTier.advancedEffectOptions?.map(value => <option>{value.name}</option>)}
                            </select>
                            <i>arrow_drop_down</i>
                        </div>}
                </td>
                <td>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.attackDescription} onChange={event => db.powers.update([props.id, props.tier], {attackDescription: event.target.value})}/>
                        <label>Attack Description</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td className={"small-width"}>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.defenseName} onChange={event => db.powers.update([props.id, props.tier], {defenseName: event.target.value})}/>
                        <label>Defense Name</label>
                    </div>
                </td>
                <td>{karmaPowerStatsForTier.defenseCost}</td>
                <td></td>
                <td></td>
                <td>+{karmaPowerStatsForTier.defenseEffectModifier} to DEF on next turn.</td>
                <td>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.defenseDescription} onChange={event => db.powers.update([props.id, props.tier], {defenseDescription: event.target.value})}/>
                        <label>Defense Description</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td className={"small-width"}>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.comboName} onChange={event => db.powers.update([props.id, props.tier], {comboName: event.target.value})}/>
                        <label>Combo Name</label>
                    </div>
                </td>
                <td>{karmaPowerStatsForTier.comboCost}</td>
                <td>{karmaPowerStatsForTier.comboDamage}</td>
                <td>{karmaPowerStatsForTier.comboRange}</td>
                <td>{props.powerKit.effect}</td>
                <td>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.comboDescription} onChange={event => db.powers.update([props.id, props.tier], {comboDescription: event.target.value})}/>
                        <label>Combo Description</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td className={"small-width"}>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.signatureName} onChange={event => db.powers.update([props.id, props.tier], {signatureName: event.target.value})}/>
                        <label>Signature Name</label>
                    </div>
                </td>
                <td>{karmaPowerStatsForTier.signatureCost}</td>
                <td>{karmaPowerStatsForTier.signatureDamage}</td>
                <td>{karmaPowerStatsForTier.signatureRange}</td>
                <td>{props.powerKit.effect}</td>
                <td>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.signatureDescription} onChange={event => db.powers.update([props.id, props.tier], {signatureDescription: event.target.value})}/>
                        <label>Signature Description</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td className={"small-width"}>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.locomotionName} onChange={event => db.powers.update([props.id, props.tier], {locomotionName: event.target.value})}/>
                        <label>Locomotion Name</label>
                    </div>
                </td>
                <td>{karmaPowerStatsForTier.locomotionCost}</td>
                <td></td>
                <td></td>
                <td>+{karmaPowerStatsForTier.locomotionModifier} MOV</td>
                <td>
                    <div className="field border small label">
                        <input type="text" value={props.powerKit.locomotionDescription} onChange={event => db.powers.update([props.id, props.tier], {locomotionDescription: event.target.value})}/>
                        <label>Locomotion Description</label>
                    </div>
                </td>
            </tr>
            </tbody>
        </table>
    </>
}