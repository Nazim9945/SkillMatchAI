import { toast } from "sonner"


const ToastCustom = ({text}:{text:string}) => {
  return (
    <> 
  {  toast(text,{position:"bottom-right",style:{
        width:"350px",
        height:"80px",
        fontSize:"15px",
        backgroundColor:"#e7e7e7"

      },
      
    })}</>
  )
}

export default ToastCustom