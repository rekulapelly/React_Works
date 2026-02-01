function AllFruits(){
    return (
        <div>
            <li>Strawberry</li>
        <li>Banana</li>
        <li>Mango</li>
        <li>Grapes</li>
        <li>Orange</li>
        <li>Apple</li>
            
            </div>)
}

function Fruit(){
    return (
    <ol>
        <AllFruits/>
    </ol>


    )
}
export default Fruit;


export function Unorderfruits(){
    return(
        <ul>
            <AllFruits/>
        </ul>
    )
}
