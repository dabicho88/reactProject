import {CartWidget} from './CartWidget'

export function Navbar(){
  
return (
    <ul>
      <li>Home</li>
      <li>Productos</li>
      <li>Favoritos</li>
      <li><CartWidget/></li>
    </ul>
    )
}