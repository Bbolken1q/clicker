import "./cookie.css"
import cookieImg from "../assets/cookie.png"


const ClickerElement = (props:{onClick:()=>void}) => {
    return (
        <img id="cookie" src={cookieImg} alt="cookie :)" onClick={props.onClick}/>
    )
}

export default ClickerElement;