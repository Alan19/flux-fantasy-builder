import React, {useEffect, useState} from 'react';
import type {SaveData} from "../../logic/save-data.ts";
import {db} from "../../logic/data-store.ts";

function ControlledTextarea(props: Readonly<{ dbField: keyof SaveData, initialValue: string, characterID: string }>) {
    const [fieldValue, setFieldValue] = useState(props.initialValue);

    useEffect(() => {
        db.characters.update(props.characterID, {[props.dbField]: fieldValue})
    }, [fieldValue, props.dbField, props.characterID]);
    return <textarea value={fieldValue} onChange={event => setFieldValue(event.target.value)}></textarea>
}

export default ControlledTextarea;

