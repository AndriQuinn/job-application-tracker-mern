
import { createContext, useContext, useState } from "react"

const ModalContext = createContext(null)

export function ModalProvider({ children }) {

    const [open, setOpen] = useState(false)
    const [content, setContent] = useState()

    return (
        <ModalContext.Provider value={{open, setOpen, content, setContent}}>
            {children}
        </ModalContext.Provider>
    )
}

export function useModal() {
    const context = useContext(ModalContext)
    if (!context) throw new Error("Error in context")
    return context
}
