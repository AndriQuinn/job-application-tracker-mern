
import { ModalProvider } from "./ModalContext";
import { LetterProvider } from "./LetterContext";

export default function AppProvider({children} : {children: React.ReactNode}) {
    return (
        <ModalProvider>
            <LetterProvider>
                {children}
            </LetterProvider>
        </ModalProvider>
    )
}
