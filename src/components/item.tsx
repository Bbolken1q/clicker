import { useState } from "react"
import "./item.css"

const ItemElement = (props: {
    name: string,
    price: number,
    upgradeValues: { clickUpgrade: number, autoclickUpgrade: number },
    priceIncreasePercentage: number
    count: number,
    setAutoClickValue: React.Dispatch<React.SetStateAction<number>>,
    setClickValue: React.Dispatch<React.SetStateAction<number>>,
    setCount: React.Dispatch<React.SetStateAction<number>>,
}) => {
    const [timesBought, setTimesBought] = useState(1);
    const [price, setPrice] = useState(props.price);
    return (
        <div
            className={props.count >= price ? "itemClass" : "itemClass unavailable"}
            onClick={() => {
                if (props.count >= price) {
                    props.setCount(prev => prev - price)
                    props.setAutoClickValue(prev => prev + props.upgradeValues.autoclickUpgrade)
                    props.setClickValue(prev => {
                        console.log(prev)
                        return prev + props.upgradeValues.clickUpgrade
                    })
                    setTimesBought(prev => prev + 1)
                    setPrice(prev => Math.ceil(prev * Math.pow(props.priceIncreasePercentage / 100, timesBought)))
                } else {
                    console.log("brak pieniędzy")
                }
            }}>
            {props.name}: ${price}
        </div>
    )
}

export default ItemElement;