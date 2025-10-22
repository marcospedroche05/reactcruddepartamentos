import axios from "axios";
import React, { Component } from "react";
import Global from "../Global";
import { Navigate } from "react-router-dom";

export default class UpdateDepartamentos extends Component {
  url = Global.urlDepartamentos;
  cajaid = React.createRef();
  cajanombre = React.createRef();
  cajalocalidad = React.createRef();
  loadDepartamento = () => {
    this.cajaid.current.value = this.props.id;
    this.cajanombre.current.value = this.props.nombre;
    this.cajalocalidad.current.value = this.props.localidad;
  };
  modificarDepartamento = (event) => {
    event.preventDefault();
    var request = "api/Departamentos";
    var id = parseInt(this.cajaid.current.value);
    var departamento = {
      numero: id,
      nombre: this.cajanombre.current.value,
      localidad: this.cajalocalidad.current.value,
    };
    axios.put(this.url + request, departamento).then((response) => {
      this.setState({
        status: true,
      });
    });
  };
  state = {
    status: false,
  };
  componentDidMount = () => {
    this.loadDepartamento();
  };
  render() {
    return (
      <div className="p-5">
        {this.state.status && <Navigate to="/" />}
        <h1>Modificar departamento</h1>
        <br />
        <form onSubmit={this.modificarDepartamento}>
          <label>ID departamento</label>
          <input
            type="number"
            ref={this.cajaid}
            readOnly
            disabled
            className="form-control"
          />
          <br />
          <label>Nombre: </label>
          <input type="text" className="form-control" ref={this.cajanombre} />
          <br />
          <label>Localidad: </label>
          <input
            type="text"
            className="form-control"
            ref={this.cajalocalidad}
          />
          <br />
          <button className="btn btn-warning text-light">Actualizar</button>
        </form>
      </div>
    );
  }
}
