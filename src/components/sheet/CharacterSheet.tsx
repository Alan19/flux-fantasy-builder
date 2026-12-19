import {type PowerKit, PowerTiers, type SaveData} from "../../logic/save-data.ts";
import {ColoredLogo} from "../ui/ColoredLogo.tsx";
import {db} from "../../logic/data-store.ts";
import LeftColumn from "./LeftColumn.tsx";
import {MiddleColumn} from "./MiddleColumn.tsx";
import {RightColumn} from "./RightColumn.tsx";
import {ActiveKarmastryPowerKit} from "./ActiveKarmastryPowerKit.tsx";
import {KarmastryPowerKit} from "./KarmastryPowerKit.tsx";
import ControlledInput from "../ui/ControlledInput.tsx";
import {BlobImage} from "../ui/BlobImage.tsx";
import blankCard from "../../assets/blank-card.png"
import {ModeToggle} from "../ui/ModeToggle.tsx";
import {BoundDBField} from "./BoundDBField.tsx";
import {CharacterSwitcher} from "../ui/CharacterSwitcher.tsx";


export function CharacterSheet(props: Readonly<{ currentCharacter: string, setCurrentCharacter: (characterID: string) => void, saveData: SaveData & { id: string }, powerKit: (PowerKit & { characterID: string, tier: PowerTiers })[] }>) {
    return <div className={"main responsive grid medium-space"}>
        <div className={'l3 s12'}>
            <ColoredLogo/>
            <div className={"bold upper"} style={{fontSize: "x-large"}}>Character Sheet</div>
        </div>
        <div className="field label border l7 s10 large">
            <BoundDBField updater={(newValue) => db.characters.update(props.saveData.id, {playerName: newValue})} initialValue={props.saveData.playerName} id={props.saveData.id}>
                {([value, setValue]) => <input type="text" value={value} onChange={event => setValue(event.target.value)}/>}
            </BoundDBField>
            {/*<input type="text" value={props.saveData.playerName} onChange={event => db.characters.update(props.saveData.id, {playerName: event.target.value})}/>*/}
            <label>Player Name</label>
        </div>
        <ModeToggle className={"s1"}/>
        <CharacterSwitcher characterImage={props.saveData.portraitImageData} currentCharacter={props.currentCharacter} setCurrentCharacter={props.setCurrentCharacter} />
        <div className={"m3 s12"}>
            <LeftColumn saveData={props.saveData}/>
        </div>
        <div className={"m6 s12"} style={{display: "flex", flexDirection: "column"}}>
            <MiddleColumn saveData={props.saveData}/>
        </div>
        <div className={"m3 s12"} style={{display: "flex", flexDirection: "column"}}>
            <RightColumn saveData={props.saveData}/>
        </div>
        <div className={"s12"}>
            <ActiveKarmastryPowerKit saveData={props.saveData} powerKit={props.powerKit}/>
        </div>
        <div className={"s12 l6"}>
            <div className="field label border extra">
                <BoundDBField updater={newValue => db.characters.update(props.saveData.id, {background: newValue})} initialValue={props.saveData.background} id={props.saveData.id}>
                    {([value, setValue]) => <textarea value={value} onChange={event => setValue(event.target.value)}/>}
                </BoundDBField>
                <label><i className={"middle"}>double_arrow</i>Background</label>
            </div>
        </div>
        <div className={"s6 l3"}>
            <div className="field label border extra">
                <textarea></textarea>
                <label><i className={"middle"}>double_arrow</i>Traits</label>
            </div>
        </div>
        <div className={"s6 l3"}>
            <div className="field label border extra">
                <textarea></textarea>
                <label><i className={"middle"}>double_arrow</i>Flaws</label>
            </div>
        </div>
        <div className={"s12"}>
            <KarmastryPowerKit powerKit={props.powerKit[0]} tier={PowerTiers.BASIC1} id={props.saveData.id} study={props.saveData.study}/>
        </div>
        <div className={"s12"}>
            <KarmastryPowerKit powerKit={props.powerKit[1]} tier={PowerTiers.BASIC2} id={props.saveData.id} study={props.saveData.study}/>
        </div>
        <div className={"s12"}>
            <KarmastryPowerKit powerKit={props.powerKit[2]} tier={PowerTiers.ADVANCED1} id={props.saveData.id} study={props.saveData.study}/>
        </div>
        <div className={"s12"}>
            <KarmastryPowerKit powerKit={props.powerKit[3]} tier={PowerTiers.ADVANCED2} id={props.saveData.id} study={props.saveData.study}/>
        </div>
        <div className={"s12 l6"}>
            <div className="field label border extra">
                <ControlledInput dbField={"karmaConfiguration"} initialValue={props.saveData.karmaConfiguration} characterID={props.saveData.id}/>
                <label className={"upper"}><i className={"middle"}>double_arrow</i>Torus, Special Weapon, or Sigil Configuration</label>
            </div>
        </div>
        <div className={"s12 l6"}>
            <div className="field label border extra">
                <ControlledInput dbField={"items"} initialValue={props.saveData.items} characterID={props.saveData.id}/>
                <label className={"upper"}><i className={"middle"}>double_arrow</i>Items</label>
            </div>
        </div>
        <div className={"s12 l3"}>
            <big className={"upper"}><i>double_arrow</i>Trading Cards in Use</big>
            <div className={"grid"}>
                <div className={"s6"}>
                    <input type={"file"} style={{cursor: "pointer"}} onChange={event => db.characters.update(props.saveData.id, {tradingCard1: event.target.files?.[0]})}/>
                    <TradingCardInUse imageProps={{className: "auto-width"}} blob={props.saveData.tradingCard1}/>
                </div>
                <div className={"s6"}>
                    <input type={"file"} style={{cursor: "pointer"}} onChange={event => db.characters.update(props.saveData.id, {tradingCard2: event.target.files?.[0]})}/>
                    <TradingCardInUse imageProps={{className: "auto-width"}} blob={props.saveData.tradingCard2}/>
                </div>
                <div className={"s6"}>
                    <input type={"file"} style={{cursor: "pointer"}} onChange={event => db.characters.update(props.saveData.id, {tradingCard3: event.target.files?.[0]})}/>
                    <TradingCardInUse imageProps={{className: "auto-width"}} blob={props.saveData.tradingCard3}/>
                </div>
                <div className={"s6"}>
                    <input type={"file"} style={{cursor: "pointer"}} onChange={event => db.characters.update(props.saveData.id, {tradingCard4: event.target.files?.[0]})}/>
                    <TradingCardInUse imageProps={{className: "auto-width"}} blob={props.saveData.tradingCard4}/>
                </div>
            </div>
        </div>
        <div className={"s12 l9"}>
            <article>
                <big><i>double_arrow</i>Skill Tree</big>
            </article>
        </div>
    </div>
}

function TradingCardInUse(props: Readonly<{ blob?: Blob, imageProps: Exclude<React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>, "src"> }>) {
    if (props.blob?.size) {
        return <BlobImage blob={props.blob} imgProps={props.imageProps}/>
    } else {
        return <img src={blankCard} {...props.imageProps}/>
    }
}