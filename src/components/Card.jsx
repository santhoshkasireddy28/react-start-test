import heroImg from '../assets/hero.png' 
import Button from './Button.jsx'
function Card(props){
    return(
         <div className="max-w-sm ml-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 p-4">
      <img src={heroImg} alt="Hero Image" className="w-34 h-auto mx-auto mt-4" />
      <div>
        <h2>{props.title}</h2>
        <p>Card content goes here. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore eligendi excepturi vitae corporis eveniet reiciendis itaque! Fuga debitis ducimus nostrum nulla, facilis veritatis! Odio dicta eligendi, libero maiores excepturi unde!</p>
        <Button />
      </div>
    </div>
    )
}

export default Card