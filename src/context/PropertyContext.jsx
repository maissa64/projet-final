import { createContext, useState, useEffect } from "react";
export const PropertyContext = createContext();


export function PropertyProvider({ children }) {
const [properties, setProperties] = useState(() => {
const saved = localStorage.getItem("properties");
return saved ? JSON.parse(saved) : [];
});


useEffect(() => {
localStorage.setItem("properties", JSON.stringify(properties));
}, [properties]);


return (
<PropertyContext.Provider value={{ properties, setProperties }}>
{children}
</PropertyContext.Provider>
);
}