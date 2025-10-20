import React, { Component } from 'react';
import Table from './Table';
import Form from './Form';
import Home from './Home';
import About from './About';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';


class App extends Component {
  state = {
    characters: [
      { name: 'Farid_l', job: 'Ad. Redes' },
      { name: 'Slavitza', job: 'Diseñadora' },
      { name: 'Jharen', job: 'Ad. Base Datos' },
      { name: 'Farid_c', job: 'Programador' },
    ],
  };
  //metodo para eliminar un elemento
  removeCharacter = (index) => {
    const { characters } = this.state;
    //filter devuelve todos menos el seleccionado
    this.setState({
      characters: characters.filter((_, i) => i !== index),
    });
  };

  handleSubmit = (character) => { // agregar un nuevo personaje
    this.setState({
      characters: [...this.state.characters, character],
    });
  };

  componentDidMount() {
    console.log('Cargando datos desde API...');
    fetch('https://jsonplaceholder.typicode.com/users') // API publica de ejemplo
      .then((response) => response.json())
      .then((data) => {
        const usuarios = data.map((user) => {
          return { name: user.name, job: user.company.bs };
        });
        this.setState((prevState) => ({
          characters: [...prevState.characters, ...usuarios],
        }));
      })
      .catch((error) => console.error('Error al cargar datos:', error));
  }

  render() {
    const nombre = 'Farid';
    const { characters } = this.state; // Extraemos del estado

    return (
      <Router>
        <div className="contenedor">
          <h1>Hola {nombre}, bienvenido a JSX :p</h1>
          <p>Estamos aprendiendo a combinar HTML con JavaScript :p</p>
          <br />
          <img src="/gatito.jpg" alt="gatitos" width="100" />
          <h2>Práctica N°6: Navegación y Despliegue </h2>

          {/* Navegación */}
          <nav style={{ marginBottom: '20px' }}>
            <Link to="/home" style={{ marginRight: '15px' }}>
              Inicio
            </Link>
            <Link to="/about">Acerca de</Link>
          </nav>
        
          {/* Rutas */}
          <Routes>
            <Route
              path="/home"
              element={
                <div>
                  <Home />
                  <Table
                    characterData={characters}
                    removeCharacter={this.removeCharacter}
                  />
                  <Form handleSubmit={this.handleSubmit} />
                </div>
              }
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </Router>
    );
  }
}

export default App;