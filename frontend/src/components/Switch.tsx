
import { Switch } from "@/components/ui/switch";

export function SwitchDemo({isChecked,handler}:{isChecked:boolean,handler:()=>void}) {
  return (
    <div className="absolute  -right-20 flex items-center   w-40 rounded-full justify-evenly gap-2">
      <Switch  style={{
        background:!isChecked ? "#999" : "#222"
      }} onClick={handler} checked={isChecked}  id="hello" className="w-[30%] "/>
      <label htmlFor="hello" className="flex-1">
            {isChecked ? "RoastMode" : "NormalMode"}
      </label>
    </div>

  );
}
