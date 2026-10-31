import {useTernaryBeerCSSDarkMode} from "../../logic/useTernaryBeerCSSDarkMode.ts";
import {clsx} from "clsx";

export function ModeToggle(props: Readonly<{ className: string | undefined }>) {
    const {ternaryDarkMode, toggleTernaryDarkMode} = useTernaryBeerCSSDarkMode()

    const iconName = (() => {
        switch (ternaryDarkMode) {
            case "light":
                ui('mode', 'light')
                return "light_mode"
            case "dark":
                ui('mode', 'dark')
                return "dark_mode"
            case "auto":
                ui('mode', 'auto')
                return "auto_mode"
        }
    })()

    return <button onClick={toggleTernaryDarkMode} className={clsx("circle border extra tertiary-border tertiary-text", props.className)}>
        <i>{iconName}</i>
    </button>;

}