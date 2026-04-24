import { InputProps } from "@/types/InputProps.interace";
const Input = ({ labelName, ...props }:InputProps) => {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            {labelName && <label>{labelName}</label>}
            <input placeholder="Поиск" {...props} className="border rounded" />
        </div>
    )
}
export default Input;