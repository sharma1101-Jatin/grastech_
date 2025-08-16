import React from 'react'
import bulba from '../src/assets/bulba.jpg'
import charm from '../src/assets/charm.png'
import electra from '../src/assets/electra.png'
import Onix from '../src/assets/Onix.png'
import squirtle from '../src/assets/squirtle.png'
import scyther from '../src/assets/scyther.png'
import heracross from '../src/assets/heracross.png'
import Gastly from '../src/assets/Gastly.png'
import Ralts from '../src/assets/Ralts.png'
import Dialga from '../src/assets/Dialga.png'
import Mewtwo from '../src/assets/Mewtwo.png'
const Pokedex = () => {
  return (
    <div className="cards-container">
      {/* Card 1 */}
      <div className="cards">
        <img className="cards-image" src={bulba} alt="Bulbasaur" width="200" height="200" />
        <h2 className="cards-title">Bulbasaur</h2>
        
        <p className="cards-text">
        Bulbasaur is a small, mainly turquoise amphibian Pokémon with red eyes and a green bulb on its back. 
        It is based on a frog/toad, with the bulb resembling a plant bulb that grows into a flower as it evolves.
        </p>
        <a href="https://pokemondb.net/pokedex/bulbasaur">Click here to Learn more</a>
      </div>
      
      {/* Card 2 */}
      <div className="cards">
        <img className="cards-image" src={charm} alt="" width="120" height="120" />
        <h2 className="cards-title">Charmendor</h2>
        <p className="cards-text">
        Charmander is a bipedal, reptilian Pokémon. Most of its body is colored orange, while its underbelly is light yellow and it has blue eyes. 
        It has a flame at the end of its tail, which is said to signify its health.<br></br>
          <a href = "https://pokemondb.net/pokedex/charmander">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 3 */}
      <div className="cards">
        <img className="cards-image" src={electra} alt="" width="120" height="150" />
        <h2 className="cards-title">Electrabuzz</h2>
        <p className="cards-text">
          Electabuzz is a type of bipedal, feline-like Pokémon with bright yellow coloring and black stripes. 
          It has lightning bolt shaped-markings on its body and large forearms<br></br>
          <a href = "https://pokemondb.net/pokedex/electabuzz">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 4 */}
      <div className="cards">
        <img className="cards-image" src={Onix} alt="" width="150" height="150" />
        <h2 className="cards-title">Onix</h2>
        <p className="cards-text">
          Onix is a Pokémon composed of a giant chain of gray boulders that become smaller towards the tail. 
          Its length makes it the tallest Rock-type Pokémon. It has black eyes and a rounded snout. On top of its head is a rocky spine. <br></br>
          <a href = "https://pokemondb.net/pokedex/onix">Click here to Learn more</a>
        </p>
      </div>

      {/* Card  5 */}
      <div className="cards">
        <img className="cards-image" src={squirtle} alt="" width="150" height="150" />
        <h2 className="cards-title">Squirtle</h2>
        <p className="cards-text">
          Squirtle is a bipedal, reptilian Pokémon. It has a blue body with purple eyes, a light brown belly, and a tough red-brown shell on its back. 
          It has a long tail that curls into a spiral..<br></br>
          <a href = "https://pokemondb.net/pokedex/squirtle">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 6 */}
      <div className="cards">
        <img className="cards-image" src={scyther} alt="" width="150" height="150" />
        <h2 className="cards-title">Scyther</h2>
        <p className="cards-text">
          Scyther is a green, insectoid Pokémon. It has large, blade-like forearms, a pair of wings on its back, and it stands on two clawed feet. 
          Its head is topped with a pointed crest. Scyther's design is primarily inspired by a praying mantis.<br></br>
          <a href = "https://pokemondb.net/pokedex/scyther">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 7 */}
      <div className="cards">
        <img className="cards-image" src={heracross} alt="" width="150" height="150" />
        <h2 className="cards-title">Heracross</h2>
        <p className="cards-text">
        Heracross is a large, blue, winged bipedal beetle-like Pokémon. 
        It has a capsule-shaped thorax similar to Pinsir's, a pair of yellow eyes and two clawed arms and feet. Growing from its head is a large T-shaped horn, which is flanked on either side by a smaller antenna. 
        Heracross' horn shape depends on its gender.<br></br>
          <a href = "https://pokemondb.net/pokedex/heracross">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 8 */}
      <div className="cards">
        <img className="cards-image" src={Gastly} alt="" width="200" height="150" />
        <h2 className="cards-title">Gastly</h2>
        <p className="cards-text">
        Gastly's appearance consists of a dark sphere (its "head") surrounded by light purple gas. 
        Gastly has large, white eyes and a large mouth with a small pair of fangs.
        They capture prey by enveloping them in their poisonous gas, which can seep through skin and cause fainting.<br></br>
          <a href = "https://pokemondb.net/pokedex/gastly">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 9 */}
      <div className="cards">
        <img className="cards-image" src={Ralts} alt="" width="130" height="50" />
        <h2 className="cards-title">Ralts</h2>
        <p className="cards-text">
          Ralts is a humanoid Pokémon with a white body. It has thin arms and legs that widen toward the feet. 
          There is a wispy extension trailing off the back of its feet, creating the overall impression of a nightgown or oversized dress. 
          <br></br>
          <a href = "">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 10 */}
      <div className="cards">
        <img className="cards-image" src={Dialga} alt="" width="100" height="50" />
        <h2 className="cards-title">Dialga</h2>
        <p className="cards-text">
          Dialga is a sauropod-like Pokémon. It is mainly blue with some gray, metallic portions, such as its chest plate, which has a diamond in the center. 
          It also has various, light blue lines all over its body. 
          It has a, somewhat, wing-like structure on its back, and a crest on its head, resembling a type of dinosaur. <br></br>
          <a href = "">Click here to Learn more</a>
        </p>
      </div>

      {/* Card 11 */}
      <div className="cards">
        <img className="cards-image" src={Mewtwo} alt="" width="100" height="50" />
        <h2 className="cards-title">Mewtwo</h2>
        <p className="cards-text">
          Mewtwo is a bipedal, humanoid feline-like Pokémon. 
          Its appearance is loosely based on Mew, with a more of a mutated human-like look in addition to its feline traits due to horrific gene-splicing experiments. <br></br>
          <a href = "">Click here to Learn more</a>
        </p>
      </div>

      </div>
  )
}

export default Pokedex
