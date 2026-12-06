import IconComponent from "./IconComponent"

export function ButtonIcon({
    buttonOptions, 
    labelOptions = null,
    iconOptions = null,
    frontIconOptions = null, 
    backIconOptions = null, 
    children = null
}) {

    const content = children ?? <ButtonContent iconOptions={iconOptions} labelOptions={labelOptions} frontIconOptions={frontIconOptions} backIconOptions={backIconOptions}/>

    return  (

        (buttonOptions?.href || buttonOptions?.external)  ?
            (buttonOptions?.href) ? 
                <a className={`${buttonOptions?.className} ${buttonOptions?.defaultStyle && "flex justify-center items-center rounded-lg cursor-pointer "}` } href={buttonOptions.href} aria-label={buttonOptions.arialLabel}> 
                    {content}
                </a>
                :
                <a className={`${buttonOptions?.className} ${buttonOptions?.defaultStyle && "flex justify-center items-center rounded-lg cursor-pointer "}` } href={buttonOptions.external} aria-label={buttonOptions.arialLabel} >
                    {content}
                </a>
        :
        <button 
            className={`${buttonOptions?.className} ${buttonOptions?.defaultStyle && "flex justify-center items-center rounded-lg cursor-pointer "}` }
            onClick={buttonOptions.onClick} 
            aria-label={buttonOptions?.arialLabel ?? ""} 
            type={buttonOptions?.type ?? "button"} 
            disabled={buttonOptions?.disabled ?? false}
        > 
            {content}
        </button>
    )
}

function ButtonContent({
    iconOptions = null,
    labelOptions = null,
    frontIconOptions = null,
    backIconOptions = null
}){
    return (
        <div className="flex flex-row items-center justify-center">
            {(iconOptions || frontIconOptions)  && 
                (<IconComponent 
                    icon={iconOptions?.icon || frontIconOptions?.icon} 
                    size={(iconOptions?.size || frontIconOptions?.size)?? 14} 
                    alt={iconOptions?.alt || frontIconOptions?.alt} 
                    className={(iconOptions?.className || frontIconOptions?.className) ?? `${labelOptions ? "me-2" : "m-0"}`}
                />)
            }
            {labelOptions && (typeof labelOptions === "string" ? labelOptions : <span className={labelOptions.className}> {labelOptions.label} </span>)}
            {(backIconOptions)  && 
                (<IconComponent 
                    icon={backIconOptions?.icon} 
                    size={(backIconOptions?.size)} 
                    alt={backIconOptions?.alt ?? "icon"} 
                    className={(backIconOptions?.className) ?? `${labelOptions ? "ms-2" : "m-0"}`}
                />)
            }
        </div>
    )
}