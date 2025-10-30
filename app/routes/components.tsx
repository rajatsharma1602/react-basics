import SearchableDropdown from "~/components/searchableDropdown/dropdown";
import { countries } from "./countries";
import { useState } from "react";

export default function Components() {

    const [dropdownSelectedValue, setDropdownSelectedValue] = useState("")

    const getSelectedValue = (value: string) => {
        setDropdownSelectedValue(value)
    }

    return (<>
        <p>Selected value from dropdown is {dropdownSelectedValue}</p>

        <SearchableDropdown dropDownList={countries} getSelectedValue={getSelectedValue} />
    </>)
}