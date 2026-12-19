import './App.css'
import {db} from "./logic/data-store.ts";
import {useLiveQuery} from "dexie-react-hooks";
import {CharacterSheet} from "./components/sheet/CharacterSheet.tsx";
import {useLocalStorage} from "usehooks-ts";


function App() {
    ui('theme', '#4b19c8')
    ui('mode', 'light')

    const [currentCharacter, setCurrentCharacter] = useLocalStorage<string>("current-character", "1");

    function getActiveCharacterId() {
        return db.characters.where('id').equals(currentCharacter).first();
    }

    const allCharacters = useLiveQuery(() => db.characters.where('id').above(0).toArray());

    const character = allCharacters?.find(character => character.id === currentCharacter);

    // Overwrite character with valid ID if character is not valid
    if (!character) {
        console.debug("Invalid character!")
        db.characters.where('id').above(0).first().then(value => {
            if (value?.id) {
                setCurrentCharacter(value.id);
            }
        })
    }

    const powerKit = useLiveQuery(async () => {
        return getActiveCharacterId().then(value => {
            if (value?.id) {
                return db.powers.where('characterID').equals(value.id).toArray();
            } else {
                return undefined;
            }
        })
    })

    function changeName(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
        if (character?.id) {
            void db.characters.update(character.id, {characterName: event.target.value});
        }
    }

    return <div className={"top-margin fade"}>
        {/*<button onClick={event => createEntry()}>Add</button>*/}
        {character && powerKit && <CharacterSheet saveData={character} currentCharacter={currentCharacter} setCurrentCharacter={setCurrentCharacter} powerKit={powerKit}/>}

    </div>
}

export default App
