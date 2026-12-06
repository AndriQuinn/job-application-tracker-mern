export default function IconComponent({icon, alt, className, size = 20}) {

    if (!icon) return null
    
    return (
        <>
            {typeof icon === "string" ?
                <img src={icon} alt={alt ?? "icon"} width={size} height={size} className={className ?? ""} style={{display: "block"}}/>
                : 
                <icon size={size} className={className ?? ""} /> 
            }
        </>
    )
}