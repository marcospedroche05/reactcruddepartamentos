import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import Global from "../Global";
import axios from "axios";

export default class CreateDepartamento extends Component {
  url = Global.urlDepartamentos;
  cajaid = React.createRef();
  cajanombre = React.createRef();
  cajalocalidad = React.createRef();
  insertDepartamento = (event) => {
    event.preventDefault();
    var request = "api/Departamentos";
    var id = parseInt(this.cajaid.current.value);
    var departamento = {
      numero: id,
      nombre: this.cajanombre.current.value,
      localidad: this.cajalocalidad.current.value,
    };
    axios.post(this.url + request, departamento).then((response) => {
      this.setState({
        status: true,
      });
    });
  };
  state = {
    status: false,
  };
  render() {
    return (
      <div className="p-5">
        {this.state.status == true && <Navigate to="/" />}
        <h1>Create departamento</h1>
        <br />
        <form onSubmit={this.insertDepartamento}>
          <label>Id departamento: </label>
          <input className="form-control" type="number" ref={this.cajaid} />
          <br />
          <label>Nombre: </label>
          <input className="form-control" type="text" ref={this.cajanombre} />
          <br />
          <label>Localidad: </label>
          <input
            className="form-control"
            type="text"
            ref={this.cajalocalidad}
          />
          <br />
          <button className="btn btn-info text-light">
            Crear departamento
          </button>
        </form>
      </div>
    );
  }
}
