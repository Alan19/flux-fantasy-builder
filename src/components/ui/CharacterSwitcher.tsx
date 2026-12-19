import {useLiveQuery} from "dexie-react-hooks";
import {createEntry, db} from "../../logic/data-store.ts";
import {getKarmaSpecialty} from "../../logic/stats.ts";
import {BlobImage} from "./BlobImage.tsx";

export function CharacterSwitcher(props: Readonly<{
    currentCharacter: string,
    setCurrentCharacter: (id: string) => void,
    characterImage: Blob
}>) {
    const character = useLiveQuery(() => db.characters.where('id').above(0).toArray())
    return <>
        <button className={"circle s1 transparent"} popoverTarget={"character-select"}>
            <BlobImage blob={props.characterImage} imgProps={{className: "responsive"}} />
        </button>
        <dialog id="character-select" popover={"auto"} className={""}>
            <h2>Your OCs</h2>
            {character?.map(value => <article>
                <div className="row">
                    <BlobImage blob={value.portraitImageData} imgProps={{className: "circle large"}} />
                    <div className="max">
                        <h5>{value.characterName}</h5>
                        <div>Level {value.level} {value.affiliation} {value.study} {getKarmaSpecialty(value.study)}</div>
                    </div>
                </div>
                <nav>
                    <button onClick={() => props.setCurrentCharacter(value.id)}>Load</button>
                </nav>
            </article>)}
            <button className={"responsive border"} style={{marginTop: '1rem'}} onClick={event => createEntry()}><i>person_add</i></button>
        </dialog>
    </>
}