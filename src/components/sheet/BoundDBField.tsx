import React, {useEffect, useState} from "react";
import type {PromiseExtended} from "dexie";

interface BoundDBFieldParams<FieldType> {
    children: (value: [FieldType, React.Dispatch<React.SetStateAction<FieldType>>]) => React.JSX.Element;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    updater: (newValue: any) => PromiseExtended<number>;
    initialValue: FieldType;
    id: string;
}

export function BoundDBField<FieldType>(props: BoundDBFieldParams<FieldType>) {
    const [fieldValue, setFieldValue] = useState(props.initialValue)

    useEffect(() => {
        void props.updater(fieldValue)
    }, [fieldValue, props, props.id]);

    return props.children([fieldValue, setFieldValue]);
}