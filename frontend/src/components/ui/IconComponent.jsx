export default function IconComponent({icon, alt, className, size = 20}) {

    if (!icon) return null

    if (typeof icon === "string") {
        return (
            <img src={icon} alt={alt ?? "icon"} width={size} height={size} className={className ?? ""} style={{display: "block"}}/>
        )
    }

    const Icon = icon
     
    return <Icon size={size} className={className ?? ""} />;

}
