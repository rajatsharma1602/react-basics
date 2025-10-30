import { useState } from "react";
import { TfiAngleDown, TfiAngleUp } from "react-icons/tfi";

export default function SearchableDropdown({ dropDownList, getSelectedValue }: { dropDownList: string[], getSelectedValue: Function }) {
    const [list, setList] = useState(dropDownList);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState("");
    const [query, setQuery] = useState("")

    const handleClick = () => {
        setDropdownOpen((prev: boolean) => !prev)
    }

    function resetFilter() {
        setQuery("");
        handleClick();
        setList(dropDownList);
    }

    function updateSelectedValue(item: string) {
        setSelectedValue(item)
        resetFilter();
        getSelectedValue(item);
    }

    function filterList(query: string) {
        setQuery(query);
        const filteredList = dropDownList.filter(c => c.toLowerCase().includes(query.toLowerCase()))
        setList(filteredList)
    }

    return (<>
        <div className="border rounded-sm m-4">

            {dropdownOpen ?
                <div className="flex flex-col">
                    <div className="flex flex-row justify-between px-4 py-2 border-b-1">
                        <input className="basis-97/100 focus:outline-none" type="text" placeholder="Search..." onChange={(e) => filterList(e.target.value)} value={query} />
                        <span className="py-1"><TfiAngleDown className="basis-2/100" /></span>
                    </div>
                    <div>
                        {list.map(item => (
                            <div className="px-4 py-2 border-b-1 cursor-pointer odd:bg-white even:bg-gray-200 text-black" onClick={() => updateSelectedValue(item)}>
                                {item}
                            </div>))
                        }
                    </div>
                </div>
                :
                <div className="flex flex-row justify-between px-4 py-2" onClick={() => handleClick()}>
                    <span className="basis-auto">{selectedValue}</span> <span className="py-1"><TfiAngleUp className="basis-5" /></span>
                </div>
            }
        </div></>)

}

