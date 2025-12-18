import axios from 'axios'
import { useState } from 'react'
import DataTable from "react-data-table-component"

function App() {

  const columns = [
  {
    name: <b>Title</b>,
    selector: (film) => film.title,
    sortable: true,
  },
  {
    name: <b>Year</b>,
    selector: (film) => film.release_date,
    sortable: true,
  },
  {
    name: <b>Poster</b>,
    cell: (film) => <img src={'http://image.tmdb.org/t/p/w185' + film.poster_path} />,
    sortable: true,
  }
];

  const [recherche, setRecherche] = useState("")
  const [list, setList] = useState ([])

  const handleClick = () => {
    axios
      .get("http://api.themoviedb.org/3/search/movie?api_key=f33cd318f5135dba306176c13104506a&query=" + recherche)
      .then( (reponse) => {
        setList(reponse.data.results)
      } )
  }

  return (
    <>
      <input type="text" value={recherche} onChange={ (e) => {setRecherche(e.target.value)} }/>
      <button onClick={handleClick}>Recherche</button>
      <hr />
      <DataTable
          columns={columns}
          data={list}
      />
      <hr />
      <div>
        {list.map( (film) => <div>{film.title}</div> )}
      </div>
    </>
  )
}

export default App
