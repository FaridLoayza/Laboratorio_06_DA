import React, { Component } from 'react';

class Form extends Component {
  initialState = {
    name: '',
    job: '',
  };

  state = this.initialState;
  // Se ejecuta cada vez que el usuario escribe en un input
  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({
      [name]: value, // cambia solo el campo modificado
    });
  };
  // Envia los datos al componente padre (App)
  submitForm = () => {
    this.props.handleSubmit(this.state);
    this.setState(this.initialState); // limpia el formulario
  };

  render() {
    const { name, job } = this.state;

    return (
      <form style={{ marginTop: '20px', textAlign: 'center' }}>
        <label>Nombre:</label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={this.handleChange}
          style={{ marginLeft: '5px', marginRight: '15px' }}
        />
        <label style={{ marginLeft: '10px' }}>Trabajo:</label>
        <input
          type="text"
          name="job"
          value={job}
          onChange={this.handleChange}
        />
        <input
          type="button"
          value="Agregar"
          onClick={this.submitForm}
          style={{ marginLeft: '10px' }}
        />
      </form>
    );
  }
}

export default Form;